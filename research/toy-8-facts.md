# Toys 8.1–8.4 facts packet: "Remember the Last Squeak", "Guess the Next Letter", "The Forgetting Problem", "Gates for Remembering"

*v1.0 · 24 Dec 2026 · fact desk (Flame).*

This file holds sources, not copy. Every fact below was checked against the named source on 24 Dec 2026, unless
its confidence line says otherwise. Quotes are exact as read. Where I read a scan, a page image or an OCR text
layer, the confidence line says so. Where a text layer dropped symbols (⊙, bars, Greek letters, primes), I restored
them from the page image and say so. Ligatures (ﬁ, ﬂ) are written out as plain letters. Words I restored from a
damaged scan are in [square brackets].

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part (or only as OCR).
**Low / unverified**: widely repeated, but I could not check it. Those are collected at the end.

**Already verified elsewhere, not redone here** (cite as "see `toy-2.5-4.2-4.5-facts.md` F5.x"): Hochreiter's 1991
thesis (F5.2); Hochreiter & Schmidhuber 1997 abstract, §3.1.3 and the constant error carousel (F5.3); Bengio,
Simard & Frasconi 1994 and "information latching" (F5.4); Goodfellow et al. §8.2.5 and §10.7 (F5.8); Pascanu,
Mikolov & Bengio 2013 definitions and clipping (F5.9); the 1991-vs-1994 priority dispute (F5.12).

**Which toy uses what.** Toy 8.1 (hidden state, shared weights, unrolling): sections 1 (F1.1–F1.3), 2, 3. Toy 8.2
(next letter): sections 1 (F1.3), 4. Toy 8.3 (forgetting): sections 1 (F1.4), 5, 8 (F8.2–F8.4). Toy 8.4 (LSTM
gates): sections 1 (F1.5), 6, 8 (F8.5–F8.6). Flavor: section 7. History drawers: the stories at the end.

**The five things most likely to trip the copy** (details in "Commonly misstated"): (1) The 1997 LSTM had **no
forget gate**; its cell update was s(t) = s(t−1) + in·g. The forget gate is Gers, Schmidhuber & Cummins (1999
conference, 2000 journal). (2) A forget gate of **1 means keep**, 0 means forget. (3) LSTM does not "solve"
vanishing gradients: it gives one path (the cell) whose slope is f, exactly 1 only when f = 1; Gers et al. say error
flow outside the cells "tends to decay exponentially anyway". (4) Nobody single-handedly "invented BPTT in 1990":
Rumelhart, Hinton & Williams (1986) already describe unfolding with equal weights at every level, and Werbos's 1990
paper is a tutorial that lists earlier users. (5) A tanh recurrent unit with w > 1 does not explode forever: the
state saturates and the gradient turns around and shrinks (F8.4).

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

Bibliographic record as in `toy-01-facts.md` F1.1 (Springer Cham 2023, DOI
[10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0)). Chapter 8 DOI
[10.1007/978-3-031-29642-0_8](https://doi.org/10.1007/978-3-031-29642-0_8). In the 1st ed. (Springer 2018) the
RNN chapter is Chapter 7.

**F1.1 Chapter 8 contents (2nd-ed numbering).** Read in Springer's free front-matter PDF,
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 , and cross-checked against the author's own contents
PDF, https://www.charuaggarwal.net/TOC-neuralii.pdf (identical for Chapter 8). Chapter 8 starts p. 265; Chapter 9
starts p. 305.

| Toy | Section (title as printed) | Starts p. |
|---|---|---|
| — | 8 Recurrent Neural Networks | 265 |
| — | 8.1 Introduction | 265 |
| **8.1** | **8.2 The Architecture of Recurrent Neural Networks** | **267** |
| **8.2** | **8.2.1 Language Modeling Example of RNN** | **270** |
| 8.1 (unrolling) | 8.2.2 Backpropagation Through Time | 273 |
| | 8.2.3 Bidirectional Recurrent Networks | 275 |
| | 8.2.4 Multilayer Recurrent Networks | 277 |
| **8.3** | **8.3 The Challenges of Training Recurrent Networks** | **278** |
| | 8.3.1 Layer Normalization | 281 |
| | 8.4 Echo-State Networks | 282 |
| **8.4** | **8.5 Long Short-Term Memory (LSTM)** | **285** |
| 8.4 (see also) | 8.6 Gated Recurrent Units (GRUs) | 287 |
| | 8.7 Applications of Recurrent Neural Networks (8.7.1–8.7.10) | 289 |
| | 8.8 Summary | 302 |
| | 8.9 Bibliographic Notes and Software Resources | 302 |
| | 8.10 Exercises | 303 |

- Confidence: high for numbers, titles, pages.
- §8.2.1 is "Language Modeling Example of RNN" (your guess was right in spirit; that is the exact title). §8.3 has
  one subsection (8.3.1 Layer Normalization). §8.5 and §8.6 have no subsections. §8.2.2 "Backpropagation Through
  Time" (p. 273) is the natural citation for toy 8.1's unrolling. The old packet's table already listed §8.3 p. 278
  and §8.5 p. 285 (consistent).

**F1.2 Chapter 8's opening (pp. 265–266, Springer's free two-page preview,
https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_8 ; epigraph checked on the page image).**
- Epigraph: "Democracy is the recurrent suspicion that more than half the people are right more than half the
  time."– *The New Yorker*, July 3, 1944. (Aggarwal attributes it to the magazine, not to a person.)
- §8.1: "All the neural architectures discussed in earlier chapters are inherently designed for multidimensional
  data in which there is no inherent ordering among attributes and the number of dimensions (input data items) are
  fixed. However, sequential data types such as time-series, text, and biological data do not obey this
  characteristic".
- The word-order example (p. 266): "The lion chased the deer. / The deer chased the lion. The two sentences are
  clearly very different (and the second one is unusual). However, the bag-of-words representation would deem them
  identical."
- On frugality (p. 266): "recurrent neural networks provide an excellent example of (parameter-wise) frugal
  architectural design with the help of domain-specific insights." "A key challenge is that we somehow need to
  construct a neural network with a fixed number of parameters, but with the ability to process a variable number
  of inputs."
- Confidence: high. The preview stops on p. 266, before §8.2. Note the 2nd-ed chapter opens with lion/deer; the
  1st-ed slides (F1.3) use "cat chased mouse".

**F1.3 Aggarwal's 1st-ed RNN slides: shared weights, "the cat chased the mouse", BPTT (Toys 8.1, 8.2).** Source:
http://www.charuaggarwal.net/Chap7slides.pdf (43 slides; slide group headed "Chapter 7.1–7.2"; the slides are for
the 1st edition, per his page http://www.charuaggarwal.net/neural.htm as recorded in `toy-2.5-4.2-4.5-facts.md`
F1.3). Text layer read; slides 10 and 36–38 also read as rendered images.
- Slide 3: "The sequential relationship among input elements is not encoded well." "Distinguish "cat chased mouse"
  and "mouse chased cat"".
- Slide 5, "Desiderata for Architecture Processing Sequences": "The ith element of the sequence should be fed into
  the neural network after the network has had a chance to see what has come before it." "Markov Property: Any
  element of the sequence can be predicted from its preceding elements using a fixed model." "Can be
  (approximately) enforced by using shared weights across layers." "Number of weight parameters independent of
  number of layers!"
- Slide 6, "A Time-Layered Recurrent Network [Predicting Next Word]": "Note that the weight matrices Wxh, Whh, and
  Why are shared across layers (vector architecture)." "An input xt directly encounters the hidden state
  constructed from all inputs before it."
- Slide 8: "ht = f(ht−1, xt) = tanh(Wxh xt + Whh ht−1) [Typical hidden-to-hidden]"; "yt = Why ht".
- Slide 9: "We have h1 = f(h0, x1) and h2 = f(f(h0, x1), x2)." "The vector ht is a function of x1 . . . xt."
- Slide 10, "Language Modeling Example: Predicting the Next Word" (read on the image): inputs "the", "cat",
  "chased", "the" as one-hot vectors over four words; targets "cat", "chased", "the", "mouse"; a 2-number hidden
  state per step; "Predicting the next word for the sentence "The cat chased the mouse."" "Lexicon of size four."
- Slide 12, "Training a Recurrent Network": "Main difference from traditional backpropagation is the issue of
  shared parameters: Pretend that the weights are not shared and apply normal backpropagation to compute the
  gradients with respect to each copy of the weights. Add up the gradients over the various copies of each weight.
  Perform the gradient-descent update. Algorithm is referred to as "backpropagation through time.""
- Slide 13: truncated BPTT, "Process chunk by chunk (around 100 sequence elements/layers)."
- Confidence: high for the 1st-ed slides. 2nd-ed §8.2–§8.2.2 body not read (preview stops at p. 266).
- Per-toy note (8.1/8.2): the slide figure itself shows two useful things (my reading of the numbers on slide 10).
  (a) The word "the" goes in at step 1 and again at step 4 and produces different hidden states, (0.8, 0.7) then
  (0.6, 0.8), so different predictions: the memory at work. (b) At step 1 the illustrated scores are 'the' −1.2,
  'cat' 1.3, 'chased' −0.8, 'mouse' 1.7, so the pictured network would guess "mouse", not the target "cat"; the
  other three steps put the target highest. Don't write that his example network "gets every word right".

**F1.4 Aggarwal's 1st-ed slides: vanishing and exploding over time (Toy 8.3).** Same PDF, slide group headed
"Chapters 7.5 and 7.6" (slides 31–33).
- Slide 31: "Neural network with one node per layer." "Backpropagated partial derivative get multiplied by weights
  and activation function derivatives." "Unless the values are exactly one, the partial derivatives will either
  continuously increase (explode) or decrease (vanish)."
- Slide 32: "The (i, j)th entry of J is the (i, j)th entry of the square hidden-to-hidden matrix Whh multiplied
  with the derivative of the tanh function at the current value in node j." "Multiplying m times leads to (J^T)^m
  = P Λ^m P^−1 ⇒ Largest eigenvalue decides everything!" (Λ restored; the text layer drops it.)
- Slide 33, "Other Issues with Recurrent Networks": "Hard to retain the information in a hidden state with
  successive matrix multiplications." "Hidden states of recurrent networks are inherently short-term." "No
  mechanism for fine-grained control of what information to retain from hidden states." "The LSTM uses analog
  gates to control the flow of information."
- Confidence: high (1st-ed slides). 2nd-ed §8.3 body not read.

**F1.5 Aggarwal's 1st-ed slides: LSTM gates and notation (Toy 8.4).** Slides 35–38, read on rendered images
(the text layer drops ⊙ and the bars).
- Slide 35, "Long-Term vs Short Term Memory": "An LSTM carries forward both a hidden state h_t^(k) and a cell state
  c_t^(k)." "The hidden state is like short-term memory (updated aggressively)." "The cell state is like long-term
  memory (updated gently)." "Gates used to control updates from layer to layer."
- Slide 36: "The intermediate variables are p-dimensional vector variables ī, f̄, ō, and c̄ that can be stacked to
  create a 4p-dimensional vector". Labels: "Input Gate", "Forget Gate", "Output Gate", "Cell Increment"; the first
  three use "sigm", the cell increment uses "tanh" (eq. 2).
- Slide 37: "Selectively forget and/or add to long-term memory": c̄_t^(k) = f̄ ⊙ c̄_{t−1}^(k) + ī ⊙ c̄ (3), with
  the two terms labelled "Reset?" and "Increment?". "Selectively leak long-term memory to hidden state":
  h̄_t^(k) = ō ⊙ tanh(c̄_t^(k)) (4). "In some variations, the tanh function is not used in Equation 4, and the raw
  cell state is used."
- Slide 38, "Intuition for LSTM": "Examine the LSTM with single dimension: c_t = c_{t−1} ∗ f + i ∗ c (5)".
  "Partial derivative of c_t with respect to c_{t−1} is f ⇒ multiply gradient flow with f!" "Each time-stamp has a
  different values of f ⇒ less likely to cause vanishing gradients" "Gradient flow for c_t inherited by h_t
  because h_t = o ∗ tanh(c_t)".
- So: yes, he uses i, f, o and c (with bars in the vector slides; the candidate is the "cell increment" c̄, which
  shares the letter c with the cell state), and yes, h_t = o ⊙ tanh(c_t). His wording is "less likely to cause
  vanishing gradients", not "solves".
- Confidence: high (1st-ed slides). 2nd-ed §8.5 body not read.

**F1.6 Aggarwal's 1st-ed slides on the GRU (see also for 8.4).** Slides 39–42: "Simplification of LSTM but not a
special case." "Does not use explicit cell states." Update gate z and reset gate r; "The reset gate r decides how
much of the hidden state to carry over from the previous time-stamp for a matrix-based transformation." "The
update gate z decides the relative strength of the matrix-based update and a more direct copy from previous time
stamp." Confidence: high (slides).

**F1.7 What I could not read in Aggarwal 2nd ed.** The bodies of §8.2 through §8.6. Contents, titles and pages are
verified (F1.1); wording is verified only from the 2nd-ed preview (pp. 265–266) and his 1st-ed slides. Listed again
under "Low / unverified".

---

## 2. A network with memory (Toy 8.1)

**F2.1 Elman (1990): the simple recurrent network and its context units.** Elman, J. L. (1990). "Finding
Structure in Time." *Cognitive Science* 14, 179–211, DOI
[10.1207/s15516709cog1402_1](https://doi.org/10.1207/s15516709cog1402_1). Read in a course copy of the published
scan, https://home.cs.colorado.edu/~mozer/Teaching/syllabi/3702/readings/Elman1990.pdf (header "COGNITIVE SCIENCE
14, 179-211 (1990)"); OCR text layer, with pp. 182, 186 and 192 checked on page images.
- Abstract: "One approach is to represent time implicitly by its effects on processing rather than explicitly (as
  in a spatial representation). The current report develops a proposal along these lines first described by
  Jordan (1986) which involves the use of recurrent links in order to provide networks with a dynamic memory. In
  this approach, hidden unit patterns are fed back to themselves; the internal representations which develop thus
  reflect task demands in the context of prior internal states."
- Context units (p. 182, page image): "Suppose a network (shown in Figure 2) is augmented at the input level by
  additional units; call these *Context Units*. These units are also "hidden" in the sense that they interact
  exclusively with other nodes internal to the network, and not the outside world." "The context units are
  initially set to 0.5." "Both the input units and context units activate the hidden units; the hidden units then
  feed forward to activate the output units. The hidden units also feed back to activate the context units."
  "Recurrent connections are fixed at 1.0 and are not subject to adjustment." p. 183: "This time the context units
  contain values which are exactly the hidden unit values at time t. These context units thus provide the network
  with memory."
- The name (Figure 2 caption, p. 184): "A simple recurrent network in which activations are copied from hidden
  layer to context layer on a one-for-one basis, with fixed weight of 1.0. Dotted lines represent trainable
  connections."
- Memory is not a literal record (p. 184): "Note, however, that these representations of temporal context need not
  be literal. They represent a memory which is highly task- and stimulus-dependent."
- Confidence: high (scan; quoted passages checked on page images). The term "simple recurrent network" predates
  this paper: Elman's own reference list includes Servan-Schreiber, Cleeremans & McClelland (1988), "Encoding
  sequential structure in simple recurrent networks" (CMU-CS-88-183). So "Elman's simple recurrent network" is fine;
  "Elman coined the term" is not supported.

**F2.2 Elman's temporal XOR (p. 185–186; p. 186 checked on the page image).**
- Setup: "One version involves constructing a sequence of 1-bit inputs by presenting the 2-bit inputs one bit at a
  time (i.e., in 2 time steps), followed by the 1-bit output; then continuing with another input/output pair chosen
  at random." "Here, the first and second bits are XOR-ed to produce the third; the fourth and fifth are XOR-ed to
  give the sixth; and so on." "the input consisted of a sequence of 3,000 bits constructed in this manner. This
  input stream was presented to the network shown in Figure 2 (with 1 input unit, 2 hidden units, 1 output unit,
  and 2 context units), one bit at a time. The task of the network was, at each point in time, to predict the next
  bit in the sequence."
- Result (p. 186): "In fact, after 600 passes through a 3,000-bit sequence constructed in this way, the network's
  ability to predict the sequential input closely follows the above schedule." "The error drops at those points in
  the sequence where a correct prediction is possible; at other points, the error is high." "If one looks at the
  output activations, it is apparent from the nature of the errors that the network predicts successive inputs to
  be the XOR of the previous two. This is guaranteed to be successful every third bit, and will sometimes,
  fortuitously, also result in correct predictions at other times."
- Figure 3 (read on the image): the error dips to about 0.15 every third step and sits near 0.3 otherwise; it does
  not reach zero. Two small inconsistencies in the paper itself: the caption says "root mean squared error" and
  "averaged over 1200 trials"; the text says "sum squared error" and "averaged over 1,200 cycles".
- Confidence: high. Per-toy note (8.1): a lovely sequel for "remember the last squeak": only every third item is
  predictable, and a net with two hidden units learned when. Say "the error dropped" or "was lowest", not "zero".

**F2.3 How Elman trained it: plain backprop at each step, not through time (p. 182).** "If so, the output is
compared with a teacher input, and back propagation of error (Rumelhart, Hinton, & Williams, 1986) is used to
adjust connection strengths incrementally. Recurrent connections are fixed at 1.0 and are not subject to
adjustment." The paper does not describe unfolding or backpropagation through time (no "through time" or "unfold"
in the sense of BPTT in the text). Confidence: high. Per-toy note (8.1): if the toy says "trained by backpropagation
through time", attach that to modern RNNs (F3.3), not to Elman's 1990 network.

**F2.4 Jordan (1986): the network Elman built on.** Jordan, M. I. (May 1986). *Serial Order: A Parallel
Distributed Processing Approach*. ICS Report 8604, Institute for Cognitive Science, University of California, San
Diego. Read in an OCR'd scan, https://cseweb.ucsd.edu/~gary/PAPER-SUGGESTIONS/Jordan-TR-8604-OCRed.pdf (title page:
"Michael I. Jordan", "May 1986", "ICS Report 8604").
- What feeds back (p. 9): "The plan units and the state units together serve as the input units for a network
  which implements the output function f through weighted connections from the plan and state units to the output
  units." "Finally, the next-state function is implemented with recurrent connections from the state units to
  themselves and from the output units to the state units. This allows the current state to depend on the previous
  state and on the previous output (which is itself a function of the previous state and the plan)."
- p. 11: "each output unit feeds back to a state unit with a weight of one, if each state unit feeds back to itself
  with a weight μ, and if the state units are linear." (μ restored; OCR reads "J.L".)
- Elman's summary of Jordan (p. 182): "The recurrent connections allow the network's hidden units to see its own
  previous output". Figure 1 caption: "Architecture used by Jordan (1986). Connections from output to state units
  are one-for-one, with a fixed weight of 1.0. Not all connections are shown."
- Confidence: high for the report's wording (OCR, clean in these passages). **Jordan feeds back outputs (plus state
  self-loops); Elman feeds back hidden units.**

**F2.5 Goodfellow, Bengio & Courville (2016): parameter sharing, unfolding, and the "lossy summary".** *Deep
Learning*, MIT Press, Chapter 10 "Sequence Modeling: Recurrent and Recursive Nets", official HTML,
https://www.deeplearningbook.org/contents/rnn.html (page numbers from the HTML page markers; the HTML splits words
with stray spaces, which I removed).
- Chapter intro (p. 367): "To go from multilayer networks to recurrent networks, we need to take advantage of one of
  the early ideas found in machine learning and statistical models of the 1980s: sharing parameters across
  different parts of a model. Parameter sharing makes it possible to extend and apply the model to examples of
  different forms (different lengths, here) and generalize across them."
- p. 368: "By comparison, a recurrent neural network shares the same weights across several time steps."
- §10.1, the lossy summary (p. 370): "When the recurrent network is trained to perform a task that requires
  predicting the future from the past, the network typically learns to use h(t) as a kind of lossy summary of the
  task-relevant aspects of the past sequence of inputs up to t. This summary is in general necessarily lossy, since
  it maps an arbitrary length sequence (x(t), x(t−1), x(t−2), . . . , x(2), x(1)) to a fixed length vector h(t)."
- §10.1, unfolding (p. 371): "What we call unfolding is the operation that maps a circuit, as in the left side of
  the figure, to a computational graph with repeated pieces, as in the right side." "2. It is possible to use the
  same transition function f with the same parameters at every time step." "Learning a single shared model allows
  generalization to sequence lengths that did not appear in the training set, and enables the model to be estimated
  with far fewer training examples than would be required without parameter sharing."
- Confidence: high. Your recollections are right: the phrase is "sharing parameters across different parts of a
  model" and "a kind of lossy summary".

---

## 3. Unrolling in time and backpropagation through time (Toy 8.1)

**F3.1 Rumelhart, Hinton & Williams (1986) unfold a recurrent net with the same weights at every level.**
"Learning internal representations by error propagation", in D. E. Rumelhart, J. L. McClelland & the PDP Research
Group (eds.), *Parallel Distributed Processing*, Vol. 1, MIT Press, chapter 8 (pp. 318–362). Read on page images
of the scan hosted on McClelland's site, https://stanford.edu/~jlmcc/papers/PDP/Volume%201/Chap8_PDP86.pdf (no text
layer), section "Recurrent Nets", pp. 354–355.
- p. 354: "We have thus far restricted ourselves to *feedforward* nets. This may seem like a substantial
  restriction, but as Minsky and Papert point out, there is, for every recurrent network, a feedforward network with
  identical behavior (over a finite period of time). We will now indicate how this construction can proceed and
  thereby show the correct form of the learning rule for the recurrent network." "The behavior of a recurrent
  network can be achieved in a feedforward network at the cost of duplicating the hardware many times over for the
  feedforward version of the network. We have distinct units and distinct weights for each point in time." "As long
  as we constrain the weights at each level of the feedforward network to be the same, we have a feedforward
  network which performs identically with the recurrent network of Figure 17A."
- Figure 17 caption (p. 355): "A comparison of a recurrent network and a feedforward network with identical
  behavior. *A*: A completely connected recurrent network with two units. *B*: A feedforward network which behaves
  the same as the recurrent network. In this case, we have a separate unit for each time step and we require that
  the weights connecting each layer of units to the next be the same for all layers. Moreover, they must be the same
  as the analogous weights in the recurrent case."
- p. 355: "The appropriate method for maintaining the constraint that all weights be equal is simply to keep track
  of the changes dictated for each weight at each level and then change each of the weights according to the *sum*
  of these individually prescribed changes."
- Confidence: high (page images; the caption read at lower resolution, its last two sentences re-read on a sharp
  crop). This is exactly toy 8.1's picture, and the "add up the changes" rule matches Aggarwal's slide 12 (F1.3).
  RHW credit the recurrent-to-feedforward equivalence to Minsky and Papert.

**F3.2 Werbos (1990): the classic tutorial.** Werbos, P. J. (1990). "Backpropagation Through Time: What It Does
and How to Do It." *Proceedings of the IEEE* 78(10), 1550–1560, October 1990, DOI
[10.1109/5.58337](https://doi.org/10.1109/5.58337) (Crossref record: title, volume, issue, pages). Read in the copy
hosted on a CMU course site, https://www.cs.cmu.edu/~bhiksha/courses/deeplearning/Fall.2016/pdfs/Werbos.backprop.pdf
(the page carries "U.S. Government work not protected by U.S. copyright"; "Manuscript received September 12, 1989;
revised March 15, 1990"; author at the National Science Foundation).
- Abstract: "Backpropagation is now the most widely used tool in the field of artificial neural networks. At the
  core of backpropagation is a method for calculating derivatives exactly and efficiently in any large system made
  up of elementary subsystems or calculations which are represented by known, differentiable functions; thus,
  backpropagation has many applications which do not involve neural networks as such." "This paper first reviews
  basic backpropagation, a simple method which is now being widely used in areas like pattern recognition and fault
  diagnosis. Next, it presents the basic equations for backpropagation through time, and discusses applications to
  areas like pattern recognition involving dynamic systems, systems identification, and control."
- §I: "Backpropagation through time extends this method so that it applies to dynamic systems. This allows one to
  calculate the derivatives needed when optimizing an iterative analysis procedure, a neural network with memory, or
  a control system which maximizes performance over time."
- He lists earlier users himself: "Backpropagation through time has been applied to concrete problems by a number of
  authors, including, at least, Watrous and Shastri [5], Sawai and Waibel et al. [6], Nguyen and Widrow [7], Jordan
  [8], Kawato [9], Elman and Zipser, Narendra [10], and myself [1], [11], [12], [15]."
- Confidence: high (OCR text of the typeset paper, clean in these passages).

**F3.3 How modern sources describe BPTT.**
- Goodfellow et al. §10.2 (p. 376): "The back-propagation algorithm applied to the unrolled graph with O(τ) cost is
  called back-propagation through time (BPTT)".
- Pascanu et al. 2013 §1 (PMLR p. 1310): "One approach for computing the necessary gradients is backpropagation
  through time (BPTT), where the recurrent model is represented as a multi-layer one (with an unbounded number of
  layers) and backpropagation is applied on the unrolled model (see Fig. 2)." Figure 2 caption (p. 1311):
  "Unrolling recurrent neural networks in time by creating a copy of the model for each time step."
- Confidence: high.

**F3.4 Safe phrasing for who "invented" BPTT.** The unfolding-with-shared-weights construction and the summed
update are in Rumelhart, Hinton & Williams (1986) (F3.1), who credit the equivalence idea to Minsky and Papert.
Werbos's 1990 paper presents the equations as a tutorial and lists prior applications, including his own work back
to his 1974 thesis (F3.2). Safe: "Rumelhart, Hinton and Williams described unrolling a recurrent net in 1986; Paul
Werbos's 1990 tutorial laid out backpropagation through time for a wide audience." Avoid "invented", "first", and
"coined" (who first used the phrase "backpropagation through time" was not checked; Low list). Confidence: high for
what the sources say; the priority question itself stays off the page.

---

## 4. Guess the next letter (Toy 8.2, lighter)

**F4.1 Shannon (1951): people guessing the next letter.** Shannon, C. E. (1951). "Prediction and Entropy of
Printed English." *Bell System Technical Journal* 30(1), 50–64, DOI
[10.1002/j.1538-7305.1951.tb01366.x](https://doi.org/10.1002/j.1538-7305.1951.tb01366.x). Read in a scan hosted at
https://www.princeton.edu/~wbialek/rome/refs/shannon_51.pdf ; OCR text plus page images of pp. 54–55 (a two-page
spread; the left edge of p. 55 is damaged in the scan).
- Abstract: "A new method of estimating the entropy and redundancy of a language is described. This method exploits
  the knowledge of the language statistics possessed by those who speak the language, and depends on experimental
  results in prediction of the next letter when the preceding text is known."
- The experiment, §3 "Prediction of English" (p. 54): "Select a short passage unfamiliar to the person who is to do
  the predicting. He is then asked to guess the first letter in the passage. If the guess is correct he is so
  informed, and proceeds to guess the second letter. If not, he is told the correct first letter and proceeds to
  his next guess. This is continued through the text." "Spaces were included as an additional letter, making a 27
  letter alphabet."
- One result (p. 55): "Of a total of 129 letters, 89 or 69% were guessed correctly. The errors, as [would b]e
  expected, occur most frequently at the beginning of words and [syllab]les where the line of thought has more
  possibility of branching out."
- The headline (Introduction, p. 50): "in ordinary literary English, the long range statistical effects (up to 100
  letters) reduce the entropy to something of the order of one bit per letter, with a corresponding redundancy of
  roughly 75%."
- Confidence: high for the readable text; medium for the two bracketed restorations. Per-toy note (8.2): Shannon's
  "errors at the beginning of words" and Elman's "at the onset of each new word, the error is high" (F4.3) are the
  same pattern, 39 years apart, one in people and one in a tiny network. "69%" is one typical passage of 129
  letters, not a general score.

**F4.2 Karpathy (2015): the "hello" example.** Karpathy, A. "The Unreasonable Effectiveness of Recurrent Neural
Networks", blog post dated "May 21, 2015", https://karpathy.github.io/2015/05/21/rnn-effectiveness/ (raw HTML read).
- "As a working example, suppose we only had a vocabulary of four possible letters "helo", and wanted to train an RNN
  on the training sequence "hello". This training sequence is in fact a source of 4 separate training examples: 1.
  The probability of "e" should be likely given the context of "h", 2. "l" should be likely in the context of "he",
  3. "l" should also be likely given the context of "hel", and finally 4. "o" should be likely given the context of
  "hell"."
- "Notice also that the first time the character "l" is input, the target is "l", but the second time the target is
  "o". The RNN therefore cannot rely on the input alone and must use its recurrent connection to keep track of the
  context to achieve this task."
- His diagram caption: "An example RNN with 4-dimensional input and output layers, and a hidden layer of 3 units
  (neurons)."
- Confidence: high. It is a blog post (a teaching example), not a paper. Aggarwal's 1st-ed slides show Karpathy's
  char-rnn Tiny Shakespeare samples ("Tiny Shakespeare Character-Level RNN: Karpathy, Johnson, Fei-Fei"), so the
  textbook's own teaching material points at the same work.

**F4.3 Elman (1990): letters in words (p. 192, page image read).** "The letters will be presented in sequence, one at
a time, with no breaks between the letters in a word, and no breaks between the words of different sentences."
Lexicon of 15 words; 200 sentences; "a stream of 1,270 words"; "4,963 letters"; each letter a "5-bit random vector".
"A network with 5 input units, 20 hidden units, 5 output units, and 20 context units was trained on 10 complete
presentations of the sequence." "Notice that at the onset of each new word, the error is high. As more of the word
is received the error declines, since the sequence is increasingly predictable." "This leads to ambiguities, as in
the case of the y in they (see Figure 6)". p. 193: "This simulation should not be taken as a model of word
acquisition." Confidence: high.

---

## 5. The forgetting problem (Toy 8.3)

**F5.1 Pascanu, Mikolov & Bengio (2013): the conditions, exactly.** ICML 2013, PMLR 28(3):1310–1318,
https://proceedings.mlr.press/v28/pascanu13.pdf (9 pages; PDF p. 2 = p. 1311, p. 3 = p. 1312). Read on rendered
page images (the text layer drops ρ, γ, λ). Their model is eq. (2): x_t = W_rec σ(x_{t−1}) + W_in u_t + b; footnote
1 says the more common x_t = σ(W_rec x_{t−1} + W_in u_t + b) "behaves the same" and "the two formulations are
equivalent".
- Linear case (p. 1311): "It is *sufficient* for ρ < 1, where ρ is the spectral radius of the recurrent weight
  matrix W_rec, for long term components to vanish (as t → ∞) and *necessary* for ρ > 1 for them to explode."
- Nonlinear case (p. 1311): "We generalize this result for nonlinear functions σ where |σ′(x)| is bounded,
  ‖diag(σ′(x_k))‖ ≤ γ ∈ ℛ, by relying on singular values." "We first **prove** that it is *sufficient* for λ₁ < 1/γ,
  where λ₁ is the largest singular value of W_rec, for the *vanishing gradient* problem to occur."
- pp. 1311–1312: "By inverting this proof we get the *necessary* condition for *exploding gradients*, namely that
  the largest singular value λ₁ is larger than 1/γ (otherwise the long term components would vanish instead of
  exploding). For tanh we have γ = 1 while for sigmoid we have γ = 1/4."
- Also (§2.2, p. 1312): crossing a bifurcation is "*neither sufficient nor necessary* for the gradients to explode".
- Confidence: high. Per-toy note (8.3): for the toy's one-number unit, "largest singular value" is just |w|: with
  tanh, |w| < 1 guarantees fading; |w| > 1 is required for blow-up but does not guarantee it (F8.4).

**F5.2 The product, in the sources (scalar and matrix).**
- Pascanu et al. eq. (5) (p. 1311): ∂x_t/∂x_k = ∏_{t≥i>k} ∂x_i/∂x_{i−1} = ∏_{t≥i>k} W_rec^T diag(σ′(x_{i−1})).
  §2.1: "In the same way a product of t − k real numbers can shrink to zero or explode to infinity, so does this
  product of matrices (along some direction v)." They say they are "extending similar derivations done in Bengio et
  al. (1994) where a single hidden unit case was considered".
- Goodfellow et al. §10.7 (p. 398): "In the scalar case, imagine multiplying a weight w by itself many times. The
  product w^t will either vanish or explode depending on the magnitude of w."
- Aggarwal 1st-ed slide 31 (F1.4): one node per layer, derivative "multiplied by weights and activation function
  derivatives".
- Hochreiter & Schmidhuber 1997 §3.1.3, each factor f′·w greater or less than 1.0: see `toy-2.5-4.2-4.5-facts.md`
  F5.3.
- Confidence: high. None of these prints the toy's exact one-unit formula with an input term; F5.3 derives it and
  checks it numerically.

**F5.3 The toy's formula (derived; checked by finite differences).** For h_t = tanh(z_t), z_t = w·h_{t−1} + u·x_t +
b, with h_0 fixed: ∂h_T/∂x_1 = u·f′(z_1)·∏_{t=2..T} w·f′(z_t), where f′(z) = 1 − tanh²(z). This is the chain rule
(∂h_1/∂x_1 = f′(z_1)·u; ∂h_t/∂h_{t−1} = f′(z_t)·w) and is the scalar form of Pascanu's eq. (5) in the common
parametrization. Check: w = 0.9, u = 1, b = 0, x_1 = 1, later inputs 0, T = 10: formula 0.04194877061; centered
finite difference 0.04194877062 (F8.3). Confidence: high (derivation plus numerical check).

**F5.4 Where this sits in history.** The fading or blow-up of error signals over time steps in recurrent nets:
Hochreiter 1991 and Bengio, Simard & Frasconi 1994 (old packet F5.2, F5.4, F5.12; "independently discovered",
Goodfellow et al., F5.8 there). Goodfellow et al. §10.7: "gradients propagated over many stages tend to either
vanish (most of the time) or explode (rarely, but with much damage to the optimization)" (old packet F5.8).
Confidence: high (already verified).

---

## 6. Gates for remembering (Toy 8.4)

**F6.1 The 1995 technical report.** Hochreiter, S., & Schmidhuber, J. (1995). *Long Short Term Memory*. Technical
Report FKI-207-95, Fakultät für Informatik, Technische Universität München. Greff et al.'s reference list dates it
"August 1995". The 1997 paper's acknowledgments thank referees for comments "that helped to improve a previous
version of this article (Hochreiter and Schmidhuber, 1995)", and its last line reads "Received August 28, 1995;
accepted February 24, 1997." The 1997 reference list also has a 1996 conference paper: "Hochreiter, S., &
Schmidhuber, J. (1996). Bridging long time lags by weight guessing and "long short-term memory."" Greff et al.'s
abstract: LSTM variants "have been proposed since its inception in 1995." Confidence: high for these records
(1997 paper and Greff read); the 1995 report itself was not opened (Low list).

**F6.2 The 1997 LSTM: input and output gates, no forget gate.** Same copy as old packet F5.3
(https://deeplearning.cs.cmu.edu/F23/document/readings/LSTM.pdf ; *Neural Computation* 9(8), 1735–1780).
- §4.1 (p. 1743): "A multiplicative input gate unit is introduced to protect the memory contents stored in j from
  perturbation by irrelevant inputs, and a multiplicative output gate unit is introduced to protect other units from
  perturbation by currently irrelevant memory contents stored in j." "Each memory cell is built around a central
  linear unit with a fixed self-connection (the CEC)." (Your recalled wording is exact.)
- The cell update (p. 1744): y^{c_j}(t) = y^{out_j}(t) h(s_{c_j}(t)), with "s_{c_j}(0) = 0, s_{c_j}(t) =
  s_{c_j}(t − 1) + y^{in_j}(t) g(net_{c_j}(t)) for t > 0." (Subscripts restored from layout.) The old state is
  carried with coefficient 1: there is no forget term.
- Figure 1 caption (p. 1744): "The self-recurrent connection (with weight 1.0) indicates feedback with a delay of one
  time step. It builds the basis of the CEC. The gate units open and close access to CEC."
- The workaround for long streams (§5, p. 1749): "Net activations are reset after each processed input sequence."
- §7 Conclusion (p. 1768): "Each memory cell's internal architecture guarantees constant error flow within its CEC,
  provided that truncated backpropagation cuts off error flow trying to leak out of memory cells." "Two gate units
  learn to open and close access to error flow within each memory cell's CEC."
- Greff et al. §III confirm: "The initial version of the LSTM block [14, 15] included (possibly multiple) cells,
  input and output gates, but no forget gate and no peephole connections." "Only the gradient of the cell was
  propagated back through time, and the gradient for the other recurrent connections was truncated."
- Confidence: high.

**F6.3 Gers, Schmidhuber & Cummins: the forget gate.** Journal: "Learning to Forget: Continual Prediction with
LSTM", *Neural Computation* 12(10), 2451–2471 (2000), DOI
[10.1162/089976600300015015](https://doi.org/10.1162/089976600300015015). Conference version (record from Greff et
al.'s reference [21]): ICANN 99, Ninth International Conference on Artificial Neural Networks (Conf. Publ. No.
470), vol. 2, pp. 850–855, 1999. Greff et al. cite the 1999 conference paper as the forget gate's source.
- Abstract, from the publisher's metadata deposited with Crossref (https://api.crossref.org/works/10.1162/089976600300015015):
  "We identify a weakness of LSTM networks processing continual input streams that are not a priori segmented into
  subsequences with explicitly marked ends at which the network's internal state could be reset. Without resets,
  the state may grow indefinitely and eventually cause the network to break down. Our remedy is a novel, adaptive
  "forget gate" that enables an LSTM cell to learn to reset itself at appropriate times, thus releasing internal
  resources."
- Body read in the accepted manuscript ("Accepted for publication in: Neural Computation, 2000"; IDSIA, Lugano),
  archived at http://web.archive.org/web/20210626185816/ftp://ftp.idsia.ch/pub/juergen/FgGates-NC.pdf , on page
  images (its text layer is garbled). Manuscript page numbers, not journal pages.
- §2.1 "Limits of standard LSTM" (p. 4): "If we present a continuous input stream, the cell states may grow in
  unbounded fashion, causing saturation of the output squashing function, h." "The problem did not arise in the
  experiments reported by Hochreiter & Schmidhuber (1997) because cell states were explicitly reset to zero before
  the start of each new sequence."
- §3 "Solution: Forget Gates" (p. 5): "Our solution to the problem above is to use adaptive "forget gates" which learn
  to reset memory blocks once their contents are out of date and hence useless. By resets we do not only mean
  immediate resets to zero but also gradual resets corresponding to slowly fading cell states." "More specifically,
  we replace standard LSTM's constant CEC weight 1.0 by the multiplicative forget gate activation y^φ."
- §3.1 (p. 5): "We use the logistic sigmoid with range [0, 1] as squashing function f_φj. Its output becomes the
  weight of the self recurrent connection of the internal state s_c in equation (3)." Eq. (7): s_c(t) = y^φ(t)
  s_c(t−1) + y^in(t) g(net_c(t)).
- **The bias (p. 5): yes, positive.** "Bias weights for LSTM gates are initialized with negative values for input and
  output gates (see Hochreiter & Schmidhuber, 1997 for details), positive values for forget gates. This
  implies—compare equations (6) and (7)—that in the beginning of the training phase the forget gate activation will
  be almost 1.0, and the entire cell will behave like a standard LSTM cell. It will not explicitly forget anything
  until it has learned to forget."
- §3.2 (p. 6), on what still fades: "The effect is that the CECs are the only part of the system through which
  errors can flow back forever. This makes LSTM's updates efficient without significantly affecting learning power:
  error flow outside of cells tends to decay exponentially anyway (Hochreiter, 1991)."
- Confidence: high (abstract from the publisher's record; body from the authors' accepted manuscript, read on page
  images). Final typeset journal wording was not compared line by line.

**F6.4 Peephole connections (record only).** Gers, F. A., & Schmidhuber, J. (2000). "Recurrent nets that time and
count." IJCNN 2000, Proceedings of the IEEE-INNS-ENNS International Joint Conference on Neural Networks, vol. 3,
pp. 189–194 (record as given in Greff et al.'s reference [22]). Greff et al. §III-B: "Peephole connections
(connections from the cell to the gates, blue in Figure 1) were added to the architecture in order to make precise
timings easier to learn. Additionally, the output activation function was omitted". Confidence: medium (record and
summary via Greff; the paper itself not read).

**F6.5 Greff et al. (2017): the "vanilla" LSTM and which parts matter.** "LSTM: A Search Space Odyssey", *IEEE
TNNLS* 28(10), 2222–2232, DOI [10.1109/TNNLS.2016.2582924](https://doi.org/10.1109/TNNLS.2016.2582924). Read in
arXiv 1503.04069v2 (4 Oct 2017), equations checked on the page image (p. 2).
- Abstract: "Our results show that none of the variants can improve upon the standard LSTM architecture
  significantly, and demonstrate the forget gate and the output activation function to be its most critical
  components."
- §II: "The LSTM setup most commonly used in literature was originally described by Graves and Schmidhuber [20]. We
  refer to it as vanilla LSTM". "It features three gates (input, forget, output), block input, a single cell (the
  Constant Error Carousel), an output activation function, and peephole connections." Footnote: "Some studies omit
  peephole connections".
- Vanilla forward pass (§II-A, p. 2; ⊙ restored from the image): z̄ᵗ = W_z xᵗ + R_z yᵗ⁻¹ + b_z, zᵗ = g(z̄ᵗ)
  "block input"; īᵗ = W_i xᵗ + R_i yᵗ⁻¹ + p_i ⊙ cᵗ⁻¹ + b_i, iᵗ = σ(īᵗ) "input gate"; f̄ᵗ = W_f xᵗ + R_f yᵗ⁻¹ +
  p_f ⊙ cᵗ⁻¹ + b_f, fᵗ = σ(f̄ᵗ) "forget gate"; **cᵗ = zᵗ ⊙ iᵗ + cᵗ⁻¹ ⊙ fᵗ** "cell"; ōᵗ = W_o xᵗ + R_o yᵗ⁻¹ +
  p_o ⊙ cᵗ + b_o, oᵗ = σ(ōᵗ) "output gate"; **yᵗ = h(cᵗ) ⊙ oᵗ** "block output". "The logistic sigmoid ... is used
  as gate activation function and the hyperbolic tangent (g(x) = h(x) = tanh(x)) is usually used as the block input
  and output activation function."
- The variants are defined by switching a part off, e.g. "NFG: No Forget Gate: fᵗ = 1" and "NOAF: No Output
  Activation Function: h(x) = x". Results (§V, p. 6): "removing the output activation function (NOAF) or the forget
  gate (NFG) significantly hurt performance on all three datasets. Apart from the CEC, the ability to forget old
  information and the squashing of the cell state appear to be critical for the LSTM architecture."
- Conclusion (p. 10): "The forget gate and the output activation function are the most critical components of the
  LSTM block. Removing any of them significantly impairs performance."
- Confidence: high (arXiv version; the TNNLS typeset version was not compared).

**F6.6 Jozefowicz, Zaremba & Sutskever (2015): forget-gate bias of 1.** "An Empirical Exploration of Recurrent
Network Architectures", ICML 2015, PMLR 37:2342–2350, https://proceedings.mlr.press/v37/jozefowicz15.pdf (PDF read).
- Abstract: "We found that adding a bias of 1 to the LSTM's forget gate closes the gap between the LSTM and the
  GRU."
- §2.2 "Forget Gates Bias" (p. 2344): "Most applications of LSTMs simply initialize the LSTMs with small random
  weights which works well on many problems. But this initialization effectively sets the forget gate to 0.5. This
  introduces a vanishing gradient with a factor of 0.5 per timestep, which can cause problems whenever the long term
  dependencies are particularly severe". "This problem is addressed by simply initializing the forget gates b_f to a
  large value such as 1 or 2. By doing so, the forget gate will be initialized to a value that is close to 1,
  enabling gradient flow. This idea was present in Gers et al. (2000), but we reemphasize it since we found many
  practitioners to not be familiar with it."
- Ablations (§1): "We discovered that the input gate is important, that the output gate is unimportant, and that
  the forget gate is extremely significant on all problems except language modelling."
- Confidence: high. Two cautions: (a) their own §2 says "since LSTMs do not suffer from vanishing gradients", which
  their §2.2 (a 0.5 forget gate gives "a vanishing gradient with a factor of 0.5 per timestep") contradicts; don't
  quote the first sentence. (b) Their printed equations use a different letter scheme (i_t = tanh(...) is the
  candidate, j_t = sigm(...) the input gate) and print o_t with tanh; don't copy their equations into the toy.
  Their output-gate finding ("unimportant") differs from Greff's (output *activation function* critical); those are
  different parts, so the two papers do not contradict each other, but don't merge them.

**F6.7 GRU (see also).** Cho, K., van Merriënboer, B., Gulcehre, C., Bahdanau, D., Bougares, F., Schwenk, H., &
Bengio, Y. (2014). "Learning Phrase Representations using RNN Encoder–Decoder for Statistical Machine Translation",
arXiv 1406.1078 (v3 read). They "propose a new type of hidden unit ... that has been motivated by the LSTM unit but
is much simpler to compute and implement." "In this formulation, when the reset gate is close to 0, the hidden state
is forced to ignore the previous hidden state and reset with the current input only." "On the other hand, the update
gate controls how much information from the previous hidden state will carry over to the current hidden state."
Eq. (7): h_j^⟨t⟩ = z_j h_j^⟨t−1⟩ + (1 − z_j) h̃_j^⟨t⟩. Confidence: high. The words "GRU" and "gated recurrent unit"
do not appear in the arXiv v3 text; later papers name it (Jozefowicz et al.: "the recently-introduced Gated
Recurrent Unit (GRU)"; Greff et al. and Olah credit "Cho et al.").

**F6.8 The modern equations, and the notation clash.** Taking Greff's vanilla LSTM without peepholes (their NP
variant), in toy letters: f_t = σ(W_f x_t + R_f h_{t−1} + b_f); i_t = σ(...); o_t = σ(...); g_t = tanh(...);
c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t; h_t = o_t ⊙ tanh(c_t). This matches Greff (F6.5, with z → g, y → h), Goodfellow
eqs. 10.40–10.44 (with their letters), Aggarwal's slides (F1.5) and Olah. Confidence: high. **Letters differ by
source**, so the toy should define its own:

| Thing | Greff 2017 | Goodfellow 2016 | Aggarwal slides | Jozefowicz 2015 | Olah 2015 |
|---|---|---|---|---|---|
| cell state | c | s | c (c̄ with bar) | c | C |
| candidate | z ("block input") | the σ(b + Ux + Wh) term in eq. 10.41 | c̄ ("cell increment") | i (tanh) | C̃ |
| input gate | i | **g** | i | j | i |
| output gate | o | q | o | o | o |
| hidden output | y | h | h | h | h |

Goodfellow: "The external input gate unit g_i(t) is computed similarly to the forget gate"; their eq. 10.43:
"h_i(t) = tanh(s_i(t)) q_i(t)" (p. 406). So "g" means the input gate there and the candidate in many code libraries.

**F6.9 The forget gate *is* the carousel's self-weight, made learnable (item 8: your reading is right).**
- Gers et al. 2000: "we replace standard LSTM's constant CEC weight 1.0 by the multiplicative forget gate
  activation y^φ", and the sigmoid's "output becomes the weight of the self recurrent connection of the internal
  state" (F6.3).
- Goodfellow et al. §10.10.1 (p. 404): "The clever idea of introducing self-loops to produce paths where the
  gradient can flow for long durations is a core contribution of the initial long short-term memory (LSTM) model
  (Hochreiter and Schmidhuber, 1997). A crucial addition has been to make the weight on this self-loop conditioned on
  the context, rather than fixed (Gers et al., 2000)." Figure 10.16 caption (p. 405): "The state unit has a linear
  self-loop whose weight is controlled by the forget gate."
- Greff et al. define "No Forget Gate" as fᵗ = 1 (F6.5).
- Aggarwal slide 38: "Partial derivative of c_t with respect to c_{t−1} is f" (F1.5).
- So: with f = 1 and i = 0, c_t = c_{t−1} exactly, and the cell-path derivative ∂c_t/∂c_{t−1} = f = 1; over T steps
  ∏f = 1 (F8.6). That is the 1997 carousel (identity, weight 1.0; old packet F5.3) recovered as a special case.
- Nuance for the copy: "exactly f" is the **direct** (partial) derivative along the cell. In a modern LSTM trained
  with full BPTT, the total gradient also has paths through h_{t−1} into the gates; the 1997 and 2000 LSTMs truncated
  those (F6.2, F6.3 §3.2). Say "along the cell's own path, the slope is exactly the forget gate's value".
- Confidence: high.

**F6.10 The "conveyor belt" (Olah, 2015).** Olah, C. "Understanding LSTM Networks", blog post, "Posted on August 27,
2015", https://colah.github.io/posts/2015-08-Understanding-LSTMs/ (raw HTML read).
- "The key to LSTMs is the cell state, the horizontal line running through the top of the diagram. The cell state is
  kind of like a conveyor belt. It runs straight down the entire chain, with only some minor linear interactions.
  It's very easy for information to just flow along it unchanged."
- On the gates: "A value of zero means "let nothing through," while a value of one means "let everything through!""
  On the forget gate: "A 1 represents "completely keep this" while a 0 represents "completely get rid of this.""
- His credits: LSTMs "were introduced by Hochreiter & Schmidhuber (1997), and were refined and popularized by many
  people in following work"; Acknowledgments: "In addition to the original authors, a lot of people contributed to
  the modern LSTM."
- Is it his? "conveyor" appears nowhere in the 1997 LSTM paper, Greff et al., Jozefowicz et al., or Goodfellow et
  al. Chapter 10 (searched), and a web search found no earlier use. Confidence: high for the quote; medium that the
  metaphor originates with Olah (absence of earlier use is not proof). Safe credit: "Christopher Olah's 2015 picture
  of the cell state as a conveyor belt". Avoid "Hochreiter's conveyor belt".

**F6.11 What LSTM fixes and what it doesn't (for the toy's closing line).**
- Fixes: one path, the cell, whose step-to-step slope is f (F6.9), so memory can last as long as f stays near 1;
  1997 abstract: "bridge minimal time lags in excess of 1000 discrete-time steps by enforcing constant error flow
  through constant error carousels" (old packet F5.3).
- Doesn't: with f < 1 the cell path still shrinks as f^T (Jozefowicz: f = 0.5 gives "a factor of 0.5 per
  timestep"; F8.5); outside the cells error "tends to decay exponentially anyway" (Gers 2000 §3.2); the cell can
  grow without bound on continual streams without a forget gate (Gers 2000 §2.1).
- Aggarwal's own word: "less likely to cause vanishing gradients" (F1.5).
- Confidence: high.

---

## 7. One cat fact and one mouse fact (optional flavor)

**F7.1 Cats hear very high sounds.** Heffner, R. S., & Heffner, H. E. (1985). "Hearing range of the domestic cat."
*Hearing Research* 19(1), 85–88, DOI [10.1016/0378-5955(85)90100-5](https://doi.org/10.1016/0378-5955(85)90100-5).
Abstract (PubMed 4066516, read via NCBI E-utilities): "The behavioral audiograms of two cats were determined in order
to establish the upper and lower hearing limits for the cat. The hearing range of the cat for sounds of 70 dB SPL
extends from 48 Hz to 85 kHz, giving it one of the broadest hearing ranges among mammals." Confidence: high
(abstract). Two cats; the range is for fairly loud sounds (70 dB SPL).

**F7.2 Mice call in ultrasound.** Portfors, C. V. (2007). "Types and functions of ultrasonic vocalizations in
laboratory rats and mice." *J Am Assoc Lab Anim Sci* 46(1), 28–34 (PubMed 17203913; abstract read): "Many laboratory
rodents emit ultrasonic vocalizations." "Adult mice produce several different types of ultrasonic calls that can be
classified as different syllables. Mice produce ultrasonic vocalizations during nonaggressive interactions,
particularly during mating behaviors". Confidence: high (abstract; a review about laboratory mice). Safe flavor:
"mice make ultrasonic calls, and a cat's hearing reaches 85 kHz". Not checked: that cats use ultrasonic calls to
hunt mice (Low list).

---

## 8. Computed numbers (Python 3.13.5 floats, IEEE 754 binary64)

Script in the session scratchpad (`numbers.py`), run 24 Dec 2026. Core of it:

```python
sig  = lambda z: 1/(1+math.exp(-z));  dsig = lambda z: sig(z)*(1-sig(z))
dtanh = lambda z: 1 - math.tanh(z)**2
def run(w, h0, T, u=0.0, x=None, b=0.0):      # h_t = tanh(w*h_{t-1} + u*x_t + b)
    h, prod = h0, 1.0
    for t in range(T):
        z = w*h + u*(x[t] if x else 0.0) + b
        h = math.tanh(z); prod *= w*dtanh(z)    # running product = dh_T/dh_0
    return h, prod
```

**F8.1 Slopes.** Grid search over z ∈ [−10, 10] in steps of 0.001: max of 1 − tanh²(z) is **1.0, at z = 0**; max of
σ′(z) is **0.25, at z = 0**.

| z | tanh′(z) | σ′(z) |
|---|---|---|
| 0 | 1.000000 | 0.250000 |
| 0.5 | 0.786448 | 0.235004 |
| 1 | 0.419974 | 0.196612 |
| 2 | 0.070651 | 0.104994 |
| 3 | 0.009866 | 0.045177 |

**F8.2 Plain powers.**

| T | 0.9^T | 1.1^T | 0.5^T | 0.25^T |
|---|---|---|---|---|
| 5 | 0.59049 | 1.61051 | 0.03125 | 9.77 × 10^−4 |
| 10 | 0.348678 | 2.59374 | 9.77 × 10^−4 | 9.54 × 10^−7 |
| 20 | 0.121577 | 6.7275 | 9.54 × 10^−7 | 9.09 × 10^−13 |
| 40 | 0.0147809 | 45.2593 | 9.09 × 10^−13 | 8.27 × 10^−25 |

**F8.3 h_t = tanh(w·h_{t−1}), h_0 = 0.01: the actual product ∂h_T/∂h_0 = ∏ w·(1 − h_t²).**

| w | T | h_T | ∂h_T/∂h_0 | w^T |
|---|---|---|---|---|
| 0.9 | 5 | 0.005904 | 0.590326 | 0.59049 |
| 0.9 | 10 | 0.003486 | 0.348548 | 0.348678 |
| 0.9 | 20 | 0.001216 | 0.121526 | 0.121577 |
| 0.9 | 40 | 0.000148 | 0.0147746 | 0.0147809 |
| 1.1 | 5 | 0.016100 | 1.60903 | 1.61051 |
| 1.1 | 10 | 0.025909 | 2.58521 | 2.59374 |
| 1.1 | 20 | 0.066710 | 6.55944 | 6.7275 |
| 1.1 | 40 | 0.338054 | 18.7826 | 45.2593 |

With w = 0.9 the state stays near 0, every slope is close to 1, and the product is ≈ 0.9^T (agrees to 3–4
digits). The toy-formula check (F5.3): w = 0.9, u = 1, b = 0, x_1 = 1, rest 0, T = 10: formula 0.04194877061,
centered finite difference (ε = 10^−6) 0.04194877062.

**F8.4 w = 1.1: growth, then saturation turns it around.** The state climbs toward the fixed point h* = 0.502941
(tanh(1.1·h*) = h*), where the per-step factor is 1.1·(1 − h*²) = 0.821756 < 1.

| T | 10 | 20 | 30 | 40 | 50 | 60 | 80 | 100 | 200 |
|---|---|---|---|---|---|---|---|---|---|
| h_T | 0.0259 | 0.0667 | 0.1651 | 0.3381 | 0.4642 | 0.4969 | 0.5028 | 0.5029 | 0.5029 |
| ∂h_T/∂h_0 | 2.585 | 6.559 | 14.78 | 18.78 | 7.046 | 1.223 | 0.0250 | 4.94 × 10^−4 | 1.47 × 10^−12 |

Per-step factor every 5 steps along the run: 1.0999, 1.0997, 1.0991, 1.0977, 1.0941, 1.0852, 1.0645, 1.0232, 0.9609,
0.8982, 0.8565, 0.8359. So without input, "explosion" in a one-unit tanh loop is a passing phase: it peaks near
T ≈ 40 at about 19, then fades. Consistent with Pascanu's "necessary", not sufficient (F5.1), and with Hochreiter &
Schmidhuber's "the use of larger initial weights will not help" (old packet F5.3). Per-toy note (8.3): if the toy
wants a lasting blow-up, keep the unit near z = 0 by construction, or use a linear unit, and say so.

**F8.5 Forget gate set by its bias alone (zero input): f = σ(b_f) and f^T.**

| b_f | f | f^10 | f^20 | f^50 | f^100 |
|---|---|---|---|---|---|
| 0 | 0.500000 | 9.77 × 10^−4 | 9.54 × 10^−7 | 8.88 × 10^−16 | 7.89 × 10^−31 |
| 1 | 0.731059 | 0.0436 | 0.00190 | 1.58 × 10^−7 | 2.48 × 10^−14 |
| 2 | 0.880797 | 0.281 | 0.0790 | 0.00175 | 3.07 × 10^−6 |
| 5 | 0.993307 | 0.935 | 0.874 | 0.715 | 0.511 |

(b_f = 0 is Jozefowicz's "factor of 0.5 per timestep"; b_f = 1 or 2 is their recommendation; F6.6.)

**F8.6 f = 1, i = 0 for 50 steps:** c stays exactly 0.7 (from 0.7), and ∏f = 1.0^50 = 1.0.

- Confidence: high for all of section 8 (computed; outputs transcribed).

---

## Possible history-drawer stories

**S1. The bit that could be guessed (Toy 8.1).** Supported sentences:
- In 1990 a cognitive scientist at UC San Diego, Jeffrey Elman, gave a small network a way to remember: at each step
  it copied its hidden units into "context units" and read them back in with the next input. (F2.1)
- He fed it a stream of bits where every third bit was the XOR of the two before it, one bit at a time. (F2.2)
- Its job was to guess the next bit. Its error dropped exactly where a guess was possible: every third bit. (F2.2)
- He built on Michael Jordan's 1986 network, which fed back its own outputs instead. (F2.4)
- Avoid: "Elman invented recurrent networks", "Elman trained it with backpropagation through time" (F2.3).

**S2. Guessing letters, by people and by machines (Toy 8.2).** Supported sentences:
- In 1951 Claude Shannon asked people to guess a passage one letter at a time and told them when they were right.
  (F4.1)
- In one passage, 89 of 129 letters (69%) were guessed correctly, and the misses came most often at the beginning of
  words. (F4.1)
- In 1990, Elman's little network, reading letters with no spaces, showed the same pattern: its error was high at
  the start of each word and fell as the word went on. (F4.3)
- Avoid: "Shannon found English is exactly one bit per letter" (his words: "of the order of one bit"). (F4.1)

**S3. The gate that learned to forget (Toy 8.4).** Supported sentences:
- In 1995 Sepp Hochreiter and Jürgen Schmidhuber wrote up Long Short-Term Memory as a Munich technical report; the
  journal paper followed in 1997. (F6.1)
- Its memory cell passed its value to itself with weight 1.0, guarded by an input gate and an output gate. (F6.2)
- It had no way to let go: in their experiments the memory was wiped by hand after each sequence. (F6.2, F6.3)
- In 1999–2000 Felix Gers, Schmidhuber and Fred Cummins replaced that fixed 1.0 with a gate the network learns: the
  forget gate. (F6.3)
- They started it near 1, so the cell "will not explicitly forget anything until it has learned to forget." (F6.3)
- Fifteen years later, a large comparison found the forget gate one of the two most critical parts of the LSTM.
  (F6.5)
- Avoid: "the 1997 LSTM's forget gate" (F6.2); "LSTM solved the vanishing gradient problem" (F6.11).

---

## Commonly misstated, in one place (the copy avoids these)

1. **"LSTM solved the vanishing gradient problem."** It gives the cell a path whose slope is f; exactly 1 only when
   f = 1. With f < 1 the cell path shrinks as f^T (F8.5); error outside the cells "tends to decay exponentially
   anyway" (Gers 2000). Aggarwal: "less likely to cause vanishing gradients". Note Jozefowicz et al. write "LSTMs do
   not suffer from vanishing gradients", contradicted by their own §2.2; don't quote it. (F1.5, F6.3, F6.6, F6.11)
2. **"Hochreiter & Schmidhuber (1997) introduced the forget gate."** The 1997 cell is s(t) = s(t−1) + in·g, with
   input and output gates only; Greff: "no forget gate and no peephole connections". Forget gate: Gers, Schmidhuber
   & Cummins, ICANN 1999 and *Neural Computation* 2000. (F6.2, F6.3)
3. **"LSTM was invented in 1997."** Technical report FKI-207-95 (August 1995); journal submission received
   August 28, 1995; published 1997. Safe: "described in 1995, published in 1997". (F6.1)
4. **"Elman invented recurrent networks" / "Elman coined 'simple recurrent network'."** Elman says his proposal
   develops one "first described by Jordan (1986)" and lists many earlier proposals; Rumelhart, Hinton & Williams
   (1986) have a section "Recurrent Nets"; the term "simple recurrent networks" is in a 1988 CMU report he cites.
   Hopfield's 1982 network (PNAS 79(8):2554–2558, abstract read) is a fully interconnected memory, a different kind.
   (F2.1, F2.4, F3.1)
5. **"Werbos invented BPTT in 1990."** RHW 1986 describe the unfolding with equal weights and summed changes; Werbos
   1990 is a tutorial that lists earlier users. Use "described" or "laid out". (F3.1, F3.2, F3.4)
6. **"The hidden state remembers everything that came before."** Goodfellow et al.: "a kind of lossy summary";
   Aggarwal: "Hidden states of recurrent networks are inherently short-term." (F1.4, F2.5)
7. **"Conveyor belt" as Hochreiter's (or the 1997 paper's) term.** It is Olah's 2015 blog metaphor; "conveyor" is not
   in the 1997 paper. (F6.10)
8. **"RNNs read the whole sentence at once."** RNNs take one item at a time and carry a state (Aggarwal: "The ith
   element of the sequence should be fed into the neural network after the network has had a chance to see what has
   come before it"; Karpathy: "feed them into the RNN one at a time"). Reading all positions together is the
   Transformer's move: "based solely on attention mechanisms, dispensing with recurrence and convolutions entirely"
   and "more parallelizable" (Vaswani et al. 2017, arXiv 1706.03762 abstract, read via the arXiv API). (F1.3, F4.2)
9. **"The forget gate forgets when it's 1."** 1 means keep, 0 means forget: Olah, "A 1 represents "completely keep
   this""; Gers: near 1.0 the cell "will not explicitly forget anything". (F6.3, F6.10)
10. **"Elman trained his network with backpropagation through time."** His copy-back connections are "fixed at 1.0
    and are not subject to adjustment", and standard backprop adjusts the rest at each step. (F2.3)
11. **Jordan and Elman networks swapped.** Jordan feeds back the **outputs** (into state units, which also loop on
    themselves); Elman feeds back the **hidden units** (into context units). (F2.4)
12. **"A tanh RNN with w > 1 explodes."** Pascanu: λ₁ > 1/γ is *necessary*, not sufficient. In the one-unit loop the
    state saturates and the gradient turns around (peak ≈ 19 near T = 40, then 4.9 × 10^−4 by T = 100). (F5.1, F8.4)
13. **Pascanu's condition stated with the spectral radius for tanh/sigmoid nets.** The spectral-radius statement is
    for the linear case; the nonlinear result uses the largest singular value and γ (1 for tanh, 1/4 for sigmoid).
    (F5.1)
14. **One letter for one thing across sources.** "g" is the input gate in Goodfellow et al. and the candidate in
    many code libraries; Jozefowicz's i_t is the candidate. Define the toy's own letters. (F6.8)
15. **"Aggarwal's example network predicts every word right."** On his slide, step 1 scores 'mouse' (1.7) above the
    target 'cat' (1.3). (F1.3)
16. **"Elman's network reached zero error on the predictable bits."** The figure shows dips to about 0.15, not zero.
    (F2.2)
17. **"Cho et al. named it the GRU."** Their paper calls it "a new type of hidden unit"; the name comes in later
    papers. "Introduced by Cho et al. (2014)" is safe. (F6.7)
18. **"Shannon's subjects guessed 69% of English."** It is one passage of 129 letters; the headline estimate is
    "of the order of one bit per letter" for long-range effects. (F4.1)
19. **Cat hearing "to 100 kHz" or similar round numbers.** Heffner & Heffner: 48 Hz to 85 kHz at 70 dB SPL, two
    cats. (F7.1)

## Low / unverified, keep off the page

- **Aggarwal 2nd-ed body text** of §8.2 to §8.6: contents only (F1.1), plus the preview pp. 265–266. Whether the 2nd
  ed. keeps the cat/mouse language-model figure, the "Reset?/Increment?" labels or the i, f, o, c̄ notation is
  verified only for his 1st-ed slides (F1.3–F1.5). The 1st-ed **book** text was not read either.
- **The 1995 technical report FKI-207-95 itself**: not opened; its date and number come from Greff et al.'s
  reference list and the 1997 paper (F6.1).
- **Gers et al. 1999 (ICANN) and Gers & Schmidhuber 2000 (IJCNN, peepholes)**: records via Greff et al.'s reference
  list only (F6.3, F6.4). The 2000 *Neural Computation* body was read in the authors' accepted manuscript, not the
  typeset journal pages, so no journal page numbers for those quotes.
- **Who first used the phrase "backpropagation through time"**: not checked (Werbos 1988 "Generalization of
  backpropagation with application to a recurrent gas market model" is a candidate; not read).
- **Werbos's 1974 thesis and his priority claims** for backpropagation and BPTT: his own statement in the 1990 paper
  only (F3.2). Keep the priority question off the page.
- **Minsky & Papert's recurrent-to-feedforward equivalence** (credited by RHW, F3.1): the passage in *Perceptrons*
  was not read.
- **The epigraph's author.** Aggarwal credits "The New Yorker, July 3, 1944"; it is often attributed to E. B. White.
  Not checked. If the page uses it, credit it as Aggarwal does.
- **Servan-Schreiber, Cleeremans & McClelland (1988)**: only the title as cited by Elman; not read.
- **Jordan (1986) as later reprinted** (often cited as a 1997 book chapter in *Advances in Psychology* 121): not
  checked. Cite the ICS Report 8604.
- **Hopfield (1982)** beyond its abstract: the abstract does not use the word "recurrent"; any claim about its
  connectivity beyond "interconnected neurons" was not checked here.
- **Chung et al. (2014)**, "Empirical evaluation of gated recurrent neural networks on sequence modeling" (arXiv
  1412.3555), cited on Aggarwal's slide 43 and by Greff: not read; possibly where the name "GRU" settles.
- **Graves & Schmidhuber (2005)**, the source of the "vanilla" LSTM with full BPTT (Greff [20]): not read.
- **Cats using ultrasonic hearing to hunt mice**: not checked. Only the two abstracts in section 7 were read.
- **The PDP chapter's Figure 17 caption** was read at lower resolution; its final two sentences were re-read on a
  sharp crop, the first three were not (they were legible).
