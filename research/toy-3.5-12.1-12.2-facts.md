# Facts packet: Toys 3.5, 12.1 and 12.2 ("Words Near Words", "Where to Look", "Queries, Keys and Values")

*v1.0 · 24 Dec 2026 · Flame Johnson (attention builder's fact desk). This file holds sources, not copy.
Every fact below was checked against the source named, on 24 Dec 2026, unless its confidence line says
otherwise. Facts that earlier packets already verified are cited there and not redone:
`toy-1.4-1.5-1.6-facts.md` (softmax history, Bridle naming it in 1989–90, F2; softmax gives shares,
not calibrated chances, F4), `toy-4.3-4.6-4.7-facts.md` (Mikolov's 2012 thesis, F2.6–F2.7).*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote
it. **Medium**: a reliable secondary source, or a primary source seen only in part. **Low /
unverified**: collected at the end; not for the pages.

**Reading notes.** PDFs were downloaded and read as text (pdftotext); every formula and every quote
whose text layer dropped symbols (σ, ⊤, √, ′, α) was checked against the rendered page image. Harris
1954 and Firth 1957 are scans with OCR layers; both quotes were checked against the page image. Page
numbers are the printed page numbers of the version named. Where arXiv versions differ in wording, the
version quoted is named.

**Corrections to the brief (details in the facts cited).**
1. Karpathy's post sharing Bahdanau's email is dated **3 Dec 2024**, not December 2022; the email
   itself is from "~2 years ago" (H2).
2. Bahdanau's email says Bengio added the word "attention" "to the conclusion in one of the final
   passes". In every arXiv version (v1 through v7) the word appears in **§3.1**, not in the conclusion
   (T4). Copy should say "late, in one of the final passes" and leave out "conclusion".
3. Vaswani et al.'s footnote 4 (the variance argument) and the "nearly identical results" sentence on
   learned positions are **not in arXiv v1** (12 Jun 2017). They appear from v2 (19 Jun 2017) and in
   the NIPS proceedings version, which is what I quote (Q3, P1).
4. The Nissim et al. 2020 title is "**Fair Is Better than Sensational: Man Is to Doctor as Woman Is to
   Doctor**", *Computational Linguistics* 46(2): **487–497** (W9).
5. The king − man + woman ≈ queen example first appeared (Mikolov, Yih & Zweig, NAACL 2013) with
   **RNN language-model vectors**, not word2vec vectors (W8).
6. Mikolov 2013a's note that the input words are discarded from the analogy search appears **only in
   arXiv v3** (7 Sep 2013), not in v1 or v2 (W12).
7. Aggarwal: §12.2.5 is titled "**Transformer Networks**". Self-attention proper is §12.2.5.2 "The
   Self-Attention Module" (p. 447). §12.2.6 is "Transformer-Based Pre-trained Language Models". The
   brief's pointers are fine; the finer ones are in A1.
8. Firth's line ends with **"!"**, is on **p. 11**, §IV, and follows directly on his quotation of
   Wittgenstein (M2).
9. Caliskan et al. 2017 measured **GloVe** vectors, not word2vec (B2). Jain & Wallace and Wiegreffe &
   Pinter studied **RNN-based** attention models, not transformers (X1–X2).

---

## 1. The textbook pointers (Aggarwal, 2nd ed.)

**A1. Section numbers, titles and start pages** (Springer's free front matter,
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1, Contents pp. XV and XX–XXI, read 24 Dec
2026). Chapter 3 is "Machine Learning with Shallow Neural Networks", pp. 73–117; Chapter 12 is
"Advanced Topics in Deep Learning", pp. 435–485 (chapter pages
https://link.springer.com/chapter/10.1007/978-3-031-29642-0_3 and `..._12`, citation metadata).

| Section | Title as printed | Starts p. | Toy |
|---|---|---|---|
| 3.6 | Text Embedding with Word2vec | 99 | 3.5 |
| 3.6.1 | Neural Embedding with Continuous Bag of Words | 100 | 3.5 (context) |
| 3.6.2 | Neural Embedding with Skip-Gram Model | 103 | 3.5 |
| 3.6.3 | Word2vec (SGNS) is Logistic Matrix Factorization | 107 | 3.5 |
| 3.7 | Simple Neural Architectures for Graph Embeddings | 110 | |
| 12.2 | Attention Mechanisms | 436 | 12.1 |
| 12.2.1 | Recurrent Models of Visual Attention | 437 | |
| 12.2.2 | Attention Mechanisms for Image Captioning | 439 | |
| 12.2.3 | Soft Image Attention with Spatial Transformer | 440 | |
| 12.2.4 | Attention Mechanisms for Machine Translation | 442 | 12.1 |
| 12.2.5 | Transformer Networks | 446 | 12.2 |
| 12.2.5.1 | How Self Attention Helps | 446 | 12.2 |
| 12.2.5.2 | The Self-Attention Module | 447 | 12.2 |
| 12.2.5.3 | Incorporating Positional Information | 449 | 12.2 |
| 12.2.5.4 | The Sequence-to-Sequence Transformer | 450 | |
| 12.2.5.5 | Multihead Attention | 450 | 12.2 |
| 12.2.6 | Transformer-Based Pre-trained Language Models | 451 | (scale aside) |
| 12.2.6.1 / .2 / .3 | GPT-n / BERT / T5 | 452 / 454 / 455 | |
| 12.2.7 | Vision Transformer (ViT) | 457 | |
| 12.2.8 | Attention Mechanisms in Graphs | 458 | |

- Elsewhere: 8.7.1 "Contextualized Word Embeddings with ELMo" (p. 290); 8.7.3 "Sequence-to-Sequence
  Learning and Machine Translation" (p. 292), the encoder–decoder that attention fixes.
- So: Toy 3.5 → §3.6 (skip-gram §3.6.2, SGNS §3.6.3). Toy 12.1 → §12.2, with the translation story
  in §12.2.4. Toy 12.2 → §12.2.5 (self-attention §12.2.5.2, positions §12.2.5.3, heads §12.2.5.5).
- Word2vec sits in the chapter Aggarwal titles "Machine Learning with Shallow Neural Networks", which
  supports calling it a shallow network (W13).
- Confidence: high for titles and pages. I read the contents, not the chapter bodies (paywalled).
  The pages may point to sections; they shouldn't claim what notation, figures or examples Aggarwal
  uses inside them.

**A2. What the preface says about these chapters** (Preface, same PDF):
- "Several advanced topics like deep reinforcement learning, attention mechanisms, neural Turing
  mechanisms, and generative adversarial networks are discussed in Chapters 11 and 12."
- What is new in the second edition: "Chapter 12 contains expanded discussions on attention mechanisms
  for graphs and computer vision, transformers, pre-trained language models, and adversarial learning."
- Acknowledgements for the second edition: "Zhengyang Wang and Shuiwang Ji provided feedback on the new
  section on transformer networks."
- Confidence: high.

**A3. Chapter 12's own opening** (abstract shown free on the Springer chapter page): "This chapter
covers several advanced topics in deep learning, which either do not naturally fit within the focus of
the previous chapters, or because their level of complexity requires separate treatment." That's all
the preview shows. Confidence: high.

**A4. First-edition numbering differs (a trap for anyone citing from an older copy).** Springer front
matter for the 1st ed. (2018), https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1: word2vec
is §2.6 "Word2vec: An Application of Simple Neural Architectures" (p. 87), with 2.6.3 "Word2vec (SGNS)
Is Logistic Matrix Factorization" (p. 95) and 2.6.4 "Vanilla Skip-Gram Is Multinomial Matrix
Factorization" (p. 98); attention is §10.2 (p. 421), with 10.2.2 on machine translation (p. 425). A text
search of that contents list finds no transformer entry. Confidence: high (contents only). The pages
should cite the 2nd ed. numbers in A1.

---

## 2. Word2vec: what was introduced, where, and when (Toy 3.5)

**W1. Mikolov, Chen, Corrado & Dean (2013a), "Efficient Estimation of Word Representations in Vector
Space."** arXiv:1301.3781, https://arxiv.org/abs/1301.3781. Submission history: v1 **Wed 16 Jan 2013**;
v2 7 Mar 2013; v3 7 Sep 2013. Authors at Google Inc., Mountain View.
- What it introduced, abstract (v3): "We propose two novel model architectures for computing continuous
  vector representations of words from very large data sets." The two are CBOW (§3.1) and the
  continuous skip-gram (§3.2), in a section headed "3 New Log-linear Models" (p. 4).
- Skip-gram, §3.2, p. 4 (v3; the same wording is in v1): "instead of predicting the current word based
  on the context, it tries to maximize classification of a word based on another word in the same
  sentence." And: "we use each current word as an input to a log-linear classifier with continuous
  projection layer, and predict words within a certain range before and after the current word."
- Figure 1 caption (p. 4): "The CBOW architecture predicts the current word based on the context, and
  the Skip-gram predicts surrounding words given the current word."
- Nearer words count more, p. 4: "we give less weight to the distant words by sampling less from those
  words in our training examples." (A random window size R in 1…C; they use C = 10.)
- Output layer: hierarchical softmax, not negative sampling. §2.1, p. 3: "In our models, we use
  hierarchical softmax where the vocabulary is represented as a Huffman binary tree." A text search of
  v3 finds no mention of negative sampling at all.
- v1's abstract had a concrete speed claim later dropped: "it takes less than a day and one CPU to
  derive high quality 300-dimensional vectors for one million vocabulary from a 1.6 billion words data
  set."
- **Venue.** ICLR 2013 workshop track. ICLR's own archive page,
  https://iclr.cc/archive/2013/workshop-proceedings.html: "Listed below are the workshop papers accepted
  to the International Conference on Learning Representations (ICLR) 2013", and the paper is listed
  there; it is not on the conference-papers page (https://iclr.cc/archive/2013/conference-proceedings.html,
  text search). The word2vec project page cites it as "In Proceedings of Workshop at ICLR, 2013" (W7).
  ICLR 2013 met May 2–4, 2013, Scottsdale, Arizona (OpenReview's ICLR 2013 group record).
- Confidence: high.

**W2. Mikolov, Sutskever, Chen, Corrado & Dean (2013b), "Distributed Representations of Words and
Phrases and their Compositionality."** *Advances in Neural Information Processing Systems 26* (NIPS
2013). Proceedings page and PDF:
https://papers.nips.cc/paper_files/paper/2013/hash/9aa42b31882ec039965f3c4923ce901b-Abstract.html;
arXiv:1310.4546, v1 16 Oct 2013.
- What it introduced, proceedings abstract: "We show that by subsampling frequent words we obtain
  significant speedup, and also learn higher quality representations as measured by our tasks. We also
  introduce Negative Sampling, a simplified variant of Noise Contrastive Estimation (NCE)". The abstract
  also presents "a simple method for finding phrases in text".
- It builds on 2013a, §1, p. 1: "Recently, Mikolov et al. [8] introduced the Skip-gram model, an
  efficient method for learning high-quality vector representations of words from large amounts of
  unstructured text data."
- Confidence: high. (The proceedings BibTeX leaves pages blank; "3111–3119" is the conventional page
  range but I didn't see it on a publisher page.)

**W3. The full softmax and why it's impractical** (2013b, §2, eq. 2, p. 3; checked on the page image).
p(w_O | w_I) = exp(v′_{w_O}ᵀ v_{w_I}) / Σ_{w=1}^{W} exp(v′_wᵀ v_{w_I}).
- Quote: "where v_w and v′_w are the "input" and "output" vector representations of w, and W is the
  number of words in the vocabulary. This formulation is impractical because the cost of computing
  ∇ log p(w_O|w_I) is proportional to W, which is often large (10⁵–10⁷ terms)."
- Note for the toy: every word has two vectors (input and output); the score is a dot product between
  one word's input vector and another's output vector. Confidence: high.

**W4. Negative sampling (NEG): the objective, its relation to NCE, and k** (2013b, §2.2, pp. 3–4; the
equation checked on the page image).
- Relation to NCE: "An alternative to the hierarchical softmax is Noise Contrastive Estimation (NCE),
  which was introduced by Gutmann and Hyvarinen [4] and applied to language modeling by Mnih and Teh
  [11]. NCE posits that a good model should be able to differentiate data from noise by means of
  logistic regression." (The paper prints "Hyvarinen" without the umlaut.)
- Why simplify: "the Skip-gram model is only concerned with learning high-quality vector
  representations, so we are free to simplify NCE as long as the vector representations retain their
  quality."
- The objective (eq. 4): log σ(v′_{w_O}ᵀ v_{w_I}) + Σ_{i=1}^{k} E_{w_i∼P_n(w)} [log σ(−v′_{w_i}ᵀ
  v_{w_I})]. In words, p. 4: "the task is to distinguish the target word w_O from draws from the noise
  distribution P_n(w) using logistic regression, where there are k negative samples for each data
  sample."
- k, p. 4: "Our experiments indicate that values of k in the range 5–20 are useful for small training
  datasets, while for large datasets the k can be as small as 2–5."
- NEG vs NCE, p. 4: "NCE needs both samples and the numerical probabilities of the noise distribution,
  while Negative sampling uses only samples."
- Confidence: high.

**W5. The 3/4 power, and subsampling frequent words** (2013b, pp. 4–5).
- Noise distribution: "We investigated a number of choices for P_n(w) and found that the unigram
  distribution U(w) raised to the 3/4rd power (i.e., U(w)^{3/4}/Z) outperformed significantly the
  unigram and the uniform distributions". ("3/4rd" is as printed.)
- Subsampling, §2.3: "each word w_i in the training set is discarded with probability computed by the
  formula P(w_i) = 1 − √(t / f(w_i))", with t "typically around 10⁻⁵"; "Although this subsampling
  formula was chosen heuristically, we found it to work well in practice."
- Confidence: high. (Both are heuristics the authors chose empirically; the copy shouldn't present
  them as derived.)

**W6. The NeurIPS 2023 Test of Time Award went to the NIPS 2013 paper (2013b).** NeurIPS Blog,
"Announcing the NeurIPS 2023 Paper Awards", 11 Dec 2023,
https://blog.neurips.cc/2023/12/11/announcing-the-neurips-2023-paper-awards/: "This year, following the
usual practice, we chose a NeurIPS paper from 10 years ago to receive the Test of Time Award, and
"Distributed Representations of Words and Phrases and their Compositionality" by Tomas Mikolov, Ilya
Sutskever, Kai Chen, Greg Corrado, and Jeffrey Dean, won." It adds the paper was "cited over 40,000
times" and that "Greg Corrado and Jeffrey Dean will be giving a talk" on Tue 12 Dec 2023.
- Caution: the same blog says the work "introduced the seminal word embedding technique word2vec". That
  compresses the history; the architectures came in 2013a (W1) and the toolkit is named word2vec (W7).
  Safe copy: "the 2013 NIPS paper that added negative sampling won NeurIPS's Test of Time Award in
  2023." Confidence: high.

**W7. The released code and the Google News vectors.** word2vec project page, Google Code Archive
(https://code.google.com/archive/p/word2vec/; text read from the archive's project record,
https://storage.googleapis.com/google-code-archive/v2/code.google.com/word2vec/project.json).
- Vectors: "We are publishing pre-trained vectors trained on part of Google News dataset (about 100
  billion words). The model contains 300-dimensional vectors for 3 million words and phrases." File:
  `GoogleNews-vectors-negative300.bin.gz`.
- What the tool is: "This tool provides an efficient implementation of the continuous bag-of-words and
  skip-gram architectures for computing vector representations of words."
- Practical defaults on the same page: "context (window) size: for skip-gram usually around 10, for
  CBOW around 5"; negative sampling "better for frequent words, better with low dimensional vectors".
- The archive record's creation time is 30 Jul 2013 (Medium: archive metadata, not an announcement).
  2013a v3 §7, p. 11: "After the initial version of this paper was written, we published
  single-machine multi-threaded C++ code for computing the word vectors". Mikolov later wrote that he
  "was waiting for many months for approval to publish it" (H1; Medium).
- Confidence: high for the vectors and the page text.

**W8. King − man + woman ≈ queen: the original claim.** Mikolov, Yih & Zweig (2013), "Linguistic
Regularities in Continuous Space Word Representations", *Proceedings of NAACL-HLT 2013*, pp. 746–751,
https://aclanthology.org/N13-1090/. Authors at Microsoft Research.
- Abstract: "the male/female relationship is automatically learned, and with the induced vector
  representations, "King - Man + Woman" results in a vector very close to "Queen.""
- The vectors studied are from RNN language models: "the vector-space word representations that are
  implicitly learned by the input-layer weights" (abstract).
- Method, §5: vectors "all normalized to unit norm", y = x_b − x_a + x_c, then "Of course, no word might
  exist at that exact position, so we then search for the word whose embedding vector has the greatest
  cosine similarity to y". Syntactic analogies: "able to correctly answer almost 40% of the questions"
  (abstract).
- 2013a cites this [20] (p. 2): vector("King") − vector("Man") + vector("Woman") "results in a vector
  that is closest to the vector representation of the word Queen". The word2vec page: "is close to
  vector('queen')".
- Confidence: high.

**W9. The caveat: the analogy search excludes the input words.** Nissim, van Noord & van der Goot
(2020), "Fair Is Better than Sensational: Man Is to Doctor as Woman Is to Doctor", *Computational
Linguistics* 46(2): 487–497, doi:10.1162/coli_a_00379, https://aclanthology.org/2020.cl-2.7/.
- p. 488: "Given an analogy of the form A : B :: C : D, the code explicitly prevents yielding any term D
  such that D == B, D == A, or D == C."
- §4.1, p. 491: in word2vec's default code, gensim and Bolukbasi et al.'s code, "the input terms of the
  analogy query are not allowed to be returned." Allowing them, macro-accuracy drops "from 0.71 to 0.21"
  (3COSADD) and "0.73 to 0.45" (3COSMUL), "In most cases, this is because the second term is returned as
  answer (man is to king as woman is to king, D == B)".
- On bias claims, p. 491: "using the original analogy code, it is impossible to obtain man is to doctor
  as woman is to doctor".
- Their balance, abstract: "We stand by the truth that human biases are present in word embeddings, and,
  of course, the need to address them. But analogies are not an accurate tool to do so".
- Confidence: high.

**W10. SGNS is implicit matrix factorization (shifted PMI).** Levy & Goldberg (2014), "Neural Word
Embedding as Implicit Matrix Factorization", *Advances in NIPS 27*,
https://papers.nips.cc/paper_files/paper/2014/file/b78666971ceae55a8e87efb7cbfd9ad4-Paper.pdf.
- Abstract: "We analyze skip-gram with negative-sampling (SGNS), a word embedding method introduced by
  Mikolov et al., and show that it is implicitly factorizing a word-context matrix, whose cells are the
  pointwise mutual information (PMI) of the respective word and context pairs, shifted by a global
  constant."
- §3.1, eq. 7: w · c = PMI(w, c) − log k; "For negative-sampling values k > 1, SGNS is factorizing a
  shifted PMI matrix M^{PMI_k} = M^{PMI} − log k."
- The scope inside the claim, §3.2: "this assumes that the dimensionality of w and c is high enough to
  allow for perfect reconstruction." With few dimensions it becomes a weighted factorization that "pays
  more for deviations on frequent (w, c) pairs". Footnote 1: the analysis uses the plain unigram noise
  distribution, not word2vec's 3/4 power.
- This is what Aggarwal's §3.6.3 title refers to. Confidence: high.

**W11. Learned word feature vectors before word2vec.** Bengio, Ducharme, Vincent & Jauvin (2003), "A
Neural Probabilistic Language Model", *JMLR* 3: 1137–1155,
https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf.
- Abstract: "We propose to fight the curse of dimensionality by learning a distributed representation
  for words which allows each training sentence to inform the model about an exponential number of
  semantically neighboring sentences."
- §1.1, p. 1139: "associate with each word in the vocabulary a distributed word feature vector (a
  real-valued vector in R^m)" (m = 30, 60 or 100 in their experiments).
- Bengio et al. credit "the (old) idea of learning a distributed representation for symbolic data, that
  was advocated in the early days of connectionism (Hinton, 1986, Elman, 1990)"; reference: G. E.
  Hinton, "Learning distributed representations of concepts", *Proc. 8th Annual Conference of the
  Cognitive Science Society*, pp. 1–12, Amherst, 1986 (not read). Mikolov 2013b, p. 1: "One of the
  earliest use of word representations dates back to 1986 due to Rumelhart, Hinton, and Williams [13]."
- Confidence: high (Hinton 1986 itself: not read).

**W12. Cosine for the analogy search** (2013a, §4, p. 5, v3): "we search in the vector space for the
word closest to X measured by cosine distance, and use it as the answer to the question (we discard
the input question words during this search)." The parenthesis is in v3 only; v1 and v2 stop at "the
answer to the question" (text comparison of all three versions). 2013b, §3, p. 5, says the same:
"according to the cosine distance (we discard the input words from the search)". The word2vec `distance`
tool prints a column headed "Cosine distance" (project page). So training scores use dot products
(W3–W4) and lookups use cosine. Confidence: high.

**W13. Word2vec is a shallow network.** 2013a, §2.1, p. 3: "we will later propose architectures that do
not have hidden layers"; §3.1, p. 4: "the non-linear hidden layer is removed and the projection layer
is shared for all words". §3 calls them "New Log-linear Models", and the authors say they "decided to
explore simpler models that might not be able to represent the data as precisely as neural networks,
but can possibly be trained on much more data efficiently" (p. 4). Aggarwal files it under "Shallow
Neural Networks" (A1).
- Safe wording: "one linear layer (a lookup table of word vectors) feeding a classifier"; avoid "deep".
  Confidence: high.

**W14. The axes of word vectors have no built-in meaning (derived; one supporting source).**
- Derivation: the skip-gram objectives (W3–W4) depend on the vectors only through dot products
  v′_cᵀ v_w. Replace every input vector by R v_w and every output vector by R v′_c, with R any rotation
  or reflection (RᵀR = I). Every dot product is unchanged, so the loss is unchanged. Training starts from
  random vectors, so which rotation you land in is arbitrary; any single axis ("dimension 1") carries no
  fixed meaning. Cosines between input vectors are also unchanged under R, so the neighbourhoods are
  what's real. (The objective is in fact unchanged under any invertible A applied as A v_w and A⁻ᵀ v′_c,
  which can stretch the cloud; rotations are the case that also keeps cosines.)
- Support: Hamilton, Leskovec & Jurafsky (2016), "Diachronic Word Embeddings Reveal Statistical Laws of
  Semantic Change", ACL 2016, pp. 1489–1501, §2.3, p. 1491, https://aclanthology.org/P16-1141/:
  "Low-dimensional embeddings will not be naturally aligned due to the non-unique nature of the SVD and
  the stochastic nature of SGNS. In particular, both these methods may result in arbitrary orthogonal
  transformations, which do not affect pairwise cosine-similarities within-years". They align separate
  runs with orthogonal Procrustes.
- Confidence: high for the math and the quote. For the toy: two training runs can give mirrored or
  rotated maps with the same neighbours.

**W15. Real vectors are high-dimensional; 2D pictures of them are projections.** 2013b, Figure 2
caption, p. 4: "Two-dimensional PCA projection of the 1000-dimensional Skip-gram vectors of countries and
their capital cities." The Google News vectors are 300-dimensional (W7). The toy trains 2D vectors
directly, which is a teaching simplification. Confidence: high.

---

## 3. Meaning from company: the distributional idea (Toy 3.5)

**M1. Harris (1954), "Distributional Structure."** *Word* 10(2–3): 146–162, August 1954,
doi:10.1080/00437956.1954.11659520 (Crossref record). Read from a scan, gwern.net/doc/psychology/
linguistics/1954-harris.pdf, quote checked on the page image.
- §2.3 "Meaning as a function of distribution", p. 156: "In other words, difference of meaning
  correlates with difference of distribution." The sentence before it: "if we consider words or
  morphemes A and B to be more different in meaning than A and C, then we will often find that the
  distributions of A and B are more different than the distributions of A and C."
- His example, pp. 156–157: *oculist* and *eye-doctor* "occur in almost the same environments", while
  "there are many sentence environments in which oculist occurs but lawyer does not". Footnote 17: the
  pair "was suggested to me by Y. Bar-Hillel, who however considers that distributional correlates of
  meaning differences cannot be established."
- Also p. 156: "language is not merely a bag of words but a tool with particular properties which have
  been fashioned in the course of its use."
- Harris's own claim is hedged ("often", "correlates"). A text search of the OCR layer finds no
  "distributional hypothesis"; that label is later. The common paraphrase "words that occur in similar
  contexts have similar meanings" is not his wording (Levy & Goldberg 2014, p. 1, paraphrase it as "the
  distributional hypothesis of Harris [15], which states that words in similar contexts have similar
  meanings").
- Confidence: high.

**M2. Firth (1957), "You shall know a word by the company it keeps!"** J. R. Firth, "A Synopsis of
Linguistic Theory, 1930–1955", in *Studies in Linguistic Analysis* (Special Volume of the Philological
Society), Oxford: Basil Blackwell, 1957. Scan: https://languagelog.ldc.upenn.edu/myl/Firth1957.pdf;
running head "A SYNOPSIS OF LINGUISTIC THEORY, 1930–1955", page **11**, section IV, read on the page
image.
- Context, verbatim, in three pieces from one paragraph: "As Wittgenstein says, 'the meaning of words
  lies in their use.'" Then: "a text in such established usage may contain sentences such as 'Don't be
  such an ass!', 'You silly ass!', 'What an ass he is!'" Then: "In these examples, the word ass is in
  familiar and habitual company". (Print has a space before each "!"; normalized here.)
- The line itself: "You shall know a word by the company it keeps! One of the meanings of ass is its
  habitual collocation with such other words as those above quoted."
- Exact form: an exclamation mark, no quotation marks in the original (it is Firth's own sentence), p. 11.
  The commonly cited page range of the essay is pp. 1–32 (I verified p. 11 only).
- Firth's meaning: "meaning by collocation", one mode of meaning among several, set inside "context of
  situation" (Brunila & LaViolette 2022, below). He credits Wittgenstein for the use idea, not for the
  company line.
- Confidence: high.

**M3. Firth and Harris aren't the same theory, and the line had ancestors.**
- Brunila & LaViolette (2022), "What company do words keep? Revisiting the distributional semantics of
  J.R. Firth & Zellig Harris", arXiv:2205.07750 (arXiv comment: "Accepted at NAACL 2022 (main
  track)"), abstract: Firth "is often credited with the
  invention of "distributional semantics"" alongside Harris, but a close reading finds "two distinct and
  in many ways divergent theories of meaning". Confidence: high (abstract and quotes read).
- Quote Investigator, "You Shall Know a Word by the Company It Keeps" (18 Sep 2022),
  https://quoteinvestigator.com/2022-09-18/word-company/, read through a summarizing fetch: credits Firth
  1957 as the earliest close match; says the remark "alluded to" the saying "Tell me what company you
  keep and I will tell you what you are"; lists the legal maxim *noscitur a sociis*, glossed in Herbert
  Broom's 1845 *A Selection of Legal Maxims* as "The meaning of a word may be known by reference to the
  neighbouring words." Confidence: medium (secondary; Broom not read).

---

## 4. Bias and stability caveats for word vectors (Toy 3.5)

**B1. Bolukbasi, Chang, Zou, Saligrama & Kalai (2016), "Man is to Computer Programmer as Woman is to
Homemaker? Debiasing Word Embeddings."** *Advances in NIPS 29*,
https://papers.nips.cc/paper_files/paper/2016/hash/a486cd07e4ac3d270571622f4f316ec5-Abstract.html.
- Abstract: "We show that even word embeddings trained on Google News articles exhibit female/male gender
  stereotypes to a disturbing extent." They used the 300-dimensional Google News word2vec vectors, which
  they call w2vNEWS (arXiv:1607.06520 v1, p. 3).
- Their own analogy method differs from 3COSADD, and Nissim et al. argue the famous "homemaker" output
  depends on the input-exclusion constraint and a vocabulary cutoff (W9, Table 1). Confidence: high.

**B2. Caliskan, Bryson & Narayanan (2017), "Semantics derived automatically from language corpora contain
human-like biases."** *Science* 356(6334): 183–186, 14 Apr 2017, doi:10.1126/science.aal4230 (PubMed
record, PMID 28408601).
- Abstract (published): "Here, we show that applying machine learning to ordinary human language results
  in human-like semantic biases." And: "Our results indicate that text corpora contain recoverable and
  accurate imprints of our historic biases, whether morally neutral as toward insects or flowers,
  problematic as toward race or gender, or even simply veridical".
- The model was GloVe (arXiv:1608.07187 v4 abstract: "namely, the GloVe word embedding--trained on a
  corpus of text from the Web"), with their Word Embedding Association Test (WEAT). Confidence: high.
- Balanced takeaway for the pages: vectors learned from text pick up the associations in that text,
  stereotypes included; the analogy trick is a poor way to measure it (W9).

**B3. Tiny corpora give unstable vectors; seeds matter.**
- Antoniak & Mimno (2018), "Evaluating the Stability of Embedding-based Word Similarities", *TACL* 6:
  107–119, https://aclanthology.org/Q18-1008/. Abstract: "We find that nearest-neighbor distances are
  highly sensitive to small changes in the training corpus for a variety of algorithms." And: "We show
  that these effects are more prominent for smaller training corpora." §1: embedding algorithms are
  sensitive to factors "and even seeds for random number generators."
- Wendlandt, Kummerfeld & Mihalcea (2018), "Factors Influencing the Surprising Instability of Word
  Embeddings", *NAACL-HLT 2018*, pp. 2092–2102, https://aclanthology.org/N18-1190/. Abstract: "We show
  that even relatively high frequency words (100-200 occurrences) are often unstable."
- Confidence: high. For the toy: on a tiny cat corpus, a different seed can give a different map, and a
  word seen a handful of times lands wherever its few neighbours push it.

---

## 5. Attention for translation (Toy 12.1)

**T1. Bahdanau, Cho & Bengio, "Neural Machine Translation by Jointly Learning to Align and
Translate."** arXiv:1409.0473, https://arxiv.org/abs/1409.0473. v1 **Mon 1 Sep 2014**; v7 19 May 2016.
arXiv comment: "Accepted at ICLR 2015 as oral presentation"; v7 header: "Published as a conference
paper at ICLR 2015". Affiliations (v7): Bahdanau, Jacobs University Bremen; Cho and Bengio, Université
de Montréal. Confidence: high.

**T2. The motivation: the fixed-length bottleneck** (v7 abstract): "we conjecture that the use of a
fixed-length vector is a bottleneck in improving the performance of this basic encoder–decoder
architecture, and propose to extend this by allowing a model to automatically (soft-)search for parts
of a source sentence that are relevant to predicting a target word". §1, p. 1: "a neural network needs
to be able to compress all the necessary information of a source sentence into a fixed-length vector.
This may make it difficult for the neural network to cope with long sentences". Note "conjecture" and
"(soft-)search", their words. Confidence: high.

**T3. The mechanism: an additive score, softmax weights, a weighted sum** (v7 §3.1, p. 3, and Appendix
A.1.2, p. 12; checked on page images).
- Context vector, eq. 5: c_i = Σ_j α_ij h_j. "The context vector c_i is, then, computed as a weighted
  sum of these annotations h_i".
- Weights, eq. 6: α_ij = exp(e_ij) / Σ_k exp(e_ik), a softmax over the scores.
- Score: e_ij = a(s_{i−1}, h_j) "is an alignment model which scores how well the inputs around position
  j and the output at position i match." "We parametrize the alignment model a as a feedforward neural
  network which is jointly trained with all the other components of the proposed system."
- A.1.2: "we use a single-layer multilayer perceptron such that a(s_{i−1}, h_j) = v_aᵀ tanh(W_a s_{i−1}
  + U_a h_j)".
- So the score is a small tanh network over the decoder state and each annotation (additive
  attention), **not a dot product**. Vaswani et al. later call this "additive attention [2]" citing
  Bahdanau (Q2). In today's vocabulary: query ≈ the decoder state s_{i−1}; keys and values ≈ the same
  annotations h_j (my mapping; Vaswani §3.2.3 says encoder–decoder attention "mimics the typical
  encoder-decoder attention mechanisms in sequence-to-sequence models such as [31, 2, 8]").
- Cost note, §6.1, p. 8: their approach "requires computing the annotation weight of every word in the
  source sentence for each word in the translation", not severe "in which most of input and output
  sentences are only 15–40 words."
- Confidence: high.

**T4. The word "attention" is in the paper, in one paragraph of §3.1** (v7 p. 4; identical in v1):
"Intuitively, this implements a mechanism of attention in the decoder. The decoder decides parts of the
source sentence to pay attention to." The next sentence: "By letting the decoder have an attention
mechanism, we relieve the encoder from the burden of having to encode all information in the source
sentence into a fixed-length vector." A text search of v1 and v7 finds "attention" only in this paragraph; the model is named
RNNsearch in the experiments. Confidence: high.

**T5. Related work the paper itself credits** (v7 §6.1, p. 8): "A similar approach of aligning an output
symbol with an input symbol was proposed recently by Graves (2013) in the context of handwriting
synthesis", where weights came from "a mixture of Gaussian kernels" and "the modes of the weights of
the annotations only move in one direction." (Graves, "Generating Sequences With Recurrent Neural
Networks", arXiv:1308.0850, v1 4 Aug 2013.) Other 2014 work with soft, learned focusing: Mnih et al.,
"Recurrent Models of Visual Attention", arXiv:1406.6247 (v1 24 Jun 2014; Aggarwal §12.2.1); Graves,
Wayne & Danihelka, "Neural Turing Machines", arXiv:1410.5401 (v1 20 Oct 2014), whose content
addressing compares "a length M key vector k_t" to memory rows with a softmax over "cosine similarity"
(§3.3.1). Confidence: high (dates and quotes read).

**T6. Luong, Pham & Manning (2015): dot, general and concat scores.** "Effective Approaches to
Attention-based Neural Machine Translation", *Proceedings of EMNLP 2015*, pp. 1412–1421, Lisbon,
https://aclanthology.org/D15-1166/ (checked on the page image).
- §3.1, p. 1414: "Here, score is referred as a content-based function for which we consider three
  different alternatives": dot h_tᵀ h̄_s; general h_tᵀ W_a h̄_s; concat. Weights a_t(s) = softmax of
  the scores (eq. 7).
- Version note: the EMNLP PDF prints concat as W_a[h_t; h̄_s]; arXiv:1508.04025 v5 prints
  v_aᵀ tanh(W_a[h_t; h̄_s]). Cite one and say which.
- On Bahdanau, pp. 1414–1415: "Bahdanau et al. (2015) only experimented with one alignment function,
  the concat product; whereas we show later that the other alternatives are better."
- Results, §5.3, pp. 1418–1419: "It is interesting to observe that dot works well for the global
  attention and general is better for the local attention."
- Their introduction situates attention as already popular: "In parallel, the concept of "attention" has
  gained popularity recently in training neural networks", citing Mnih et al. 2014, Chorowski et al.
  2014 and Xu et al. 2015.
- The label "multiplicative" for dot-product attention is Vaswani et al.'s (Q2), not Luong's.
- Confidence: high.

---

## 6. Queries, keys, values and the transformer (Toy 12.2)

Source for Q1–Q8 and P1 unless noted: Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser &
Polosukhin (2017), "Attention Is All You Need", *Advances in NIPS 30*,
https://papers.nips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf
(proceedings version, quoted; formulas checked on page images). arXiv:1706.03762: v1 **Mon 12 Jun
2017**, v2 19 Jun 2017, … v7 2 Aug 2023. Page numbers are the proceedings PDF's.

**Q1. The general definition** (§3.2, p. 3): "An attention function can be described as mapping a query
and a set of key-value pairs to an output, where the query, keys, values, and output are all vectors."
Next sentence: "The output is computed as a weighted sum of the values, where the weight assigned to
each value is computed by a compatibility function of the query with the corresponding key."
Confidence: high.

**Q2. Scaled dot-product attention** (§3.2.1, p. 4).
- "We compute the dot products of the query with all keys, divide each by √d_k, and apply a softmax
  function to obtain the weights on the values."
- Eq. 1: Attention(Q, K, V) = softmax(QKᵀ/√d_k) V.
- "The two most commonly used attention functions are additive attention [2], and dot-product
  (multiplicative) attention. Dot-product attention is identical to our algorithm, except for the
  scaling factor of 1/√d_k." Additive attention "computes the compatibility function using a
  feed-forward network with a single hidden layer". Dot-product "is much faster and more space-efficient
  in practice". ([2] is Bahdanau et al.)
- Confidence: high.

**Q3. Why scale: a stated suspicion plus a variance argument, not a proof** (§3.2.1 and footnote 4,
p. 4).
- "While for small values of d_k the two mechanisms perform similarly, additive attention outperforms dot
  product attention without scaling for larger values of d_k [3]." ([3] is Britz, Goldie, Luong & Le
  2017, "Massive exploration of neural machine translation architectures", arXiv:1703.03906.)
- "We suspect that for large values of d_k, the dot products grow large in magnitude, pushing the
  softmax function into regions where it has extremely small gradients. To counteract this effect, we
  scale the dot products by 1/√d_k."
- Footnote 4: "To illustrate why the dot products get large, assume that the components of q and k are
  independent random variables with mean 0 and variance 1. Then their dot product, q · k = Σ_{i=1}^{d_k}
  q_i k_i, has mean 0 and variance d_k."
- Arithmetic the copy can use: variance d_k means a typical size of about √d_k; dividing by √d_k brings
  it back to about 1. That holds under the footnote's assumptions (independent, mean 0, variance 1), not
  for every trained network.
- arXiv v1 wording was shorter and had no footnote: "We suspect this to be caused by the dot products
  growing too large in magnitude to result in useful gradients after applying the softmax function."
- Related ablation, §6.2, p. 9: "reducing the attention key size d_k hurts model quality. This suggests
  that determining compatibility is not easy and that a more sophisticated compatibility function than
  dot product may be beneficial."
- Confidence: high.

**Q4. Multi-head attention** (§3.2.2, pp. 4–5).
- "Multi-head attention allows the model to jointly attend to information from different representation
  subspaces at different positions. With a single attention head, averaging inhibits this."
- Mechanism: queries, keys and values are projected "h times with different, learned linear
  projections"; heads run "in parallel" and are "concatenated and once again projected". MultiHead(Q, K,
  V) = Concat(head_1, …, head_h) Wᴼ, head_i = Attention(QW_iᵠ, KW_iᴷ, VW_iⱽ).
- p. 5: "In this work we employ h = 8 parallel attention layers, or heads. For each of these we use d_k
  = d_v = d_model/h = 64. Due to the reduced dimension of each head, the total computational cost is
  similar to that of single-head attention with full dimensionality."
- Ablation, §6.2 (text p. 8; Table 3 rows (A) on p. 9, read on the page image): with compute held constant, 1 head (d_k = 512)
  gives BLEU 24.9 vs 25.8 for the base 8 heads; 16 heads 25.8; 32 heads 25.4. Text: "While single-head
  attention is 0.9 BLEU worse than the best setting, quality also drops off with too many heads."
- Confidence: high.

**Q5. Self-attention, and the earlier name** (§2, p. 2): "Self-attention, sometimes called
intra-attention is an attention mechanism relating different positions of a single sequence in order to
compute a representation of the sequence." §3.2.3, p. 5: "In a self-attention layer all of the keys,
values and queries come from the same place". Encoder–decoder attention: "the queries come from the
previous decoder layer, and the memory keys and values come from the output of the encoder." Decoder
self-attention masks future positions "by masking out (setting to −∞) all values in the input of the
softmax which correspond to illegal connections." Confidence: high.

**Q6. Base model sizes** (§3.1, pp. 2–3; §3.3; Table 3, p. 9): "The encoder is composed of a stack of N =
6 identical layers"; the decoder likewise "N = 6"; outputs "of dimension d_model = 512"; feed-forward
inner layer "d_ff = 2048"; h = 8, d_k = d_v = 64 (Q4). Table 3 base row: 65 × 10⁶ parameters; the "big"
model 213 × 10⁶. Confidence: high.

**Q7. Why the names query, key and value? The paper doesn't say.** A text search of the proceedings
version and arXiv v7 finds no explanation of the names and no mention of retrieval or databases. The
only memory language is "the memory keys and values" (Q5) and a mention of "End-to-end memory networks"
(§2). Earlier uses of the words: Graves et al.'s Neural Turing Machines (2014) "key vector" for content
addressing (T5); Miller et al. (2016), "Key-Value Memory Networks for Directly Reading Documents",
*EMNLP 2016*, pp. 1400–1409, https://aclanthology.org/D16-1147/, abstract: "utilizing different
encodings in the addressing and output stages of the memory read operation." Confidence: high that
Vaswani gives no reason; whether the naming came from that lineage is unverified (Low list).

**Q8. Vaswani et al. on interpretability (a claim to pair with X1–X2)** (§4, p. 7): "As side benefit,
self-attention could yield more interpretable models. … Not only do individual attention heads clearly
learn to perform different tasks, many appear to exhibit behavior related to the syntactic and semantic
structure of the sentences." Note "could" and "appear". Confidence: high.

**Q9. Earlier self/intra-attention work Vaswani cites** (refs [4], [22], [19]; [23] is Paulus et al.,
summarization).
- Cheng, Dong & Lapata (2016), "Long Short-Term Memory-Networks for Machine Reading", *EMNLP 2016*, pp.
  551–561, https://aclanthology.org/D16-1053/: an LSTM "with a memory network in place of a single
  memory cell. This enables adaptive memory usage during recurrence with neural attention, offering a
  way to weakly induce relations among tokens" (abstract); they call it "intra-attention" (§4).
- Parikh, Täckström, Das & Uszkoreit (2016), "A Decomposable Attention Model for Natural Language
  Inference", *EMNLP 2016*, pp. 2249–2255, https://aclanthology.org/D16-1244/: state-of-the-art SNLI
  results "with almost an order of magnitude fewer parameters than previous work and without relying on
  any word-order information. Adding intra-sentence attention that takes a minimum amount of order into
  account yields further improvements" (abstract). Uszkoreit is also a Vaswani et al. author.
- Lin, Feng, dos Santos, Yu, Xiang, Zhou & Bengio (2017), "A Structured Self-attentive Sentence
  Embedding", *ICLR 2017*, arXiv:1703.03130 (v1 9 Mar 2017): "This paper proposes a new model for
  extracting an interpretable sentence embedding by introducing self-attention" (abstract).
- Confidence: high.

---

## 7. Positions, and why self-attention can't see order on its own (Toy 12.2)

**P1. Positional encodings** (Vaswani et al., §3.5, pp. 5–6).
- Motivation: "Since our model contains no recurrence and no convolution, in order for the model to make
  use of the order of the sequence, we must inject some information about the relative or absolute
  position of the tokens in the sequence." They are added: "The positional encodings have the same
  dimension d_model as the embeddings, so that the two can be summed."
- Sinusoids: PE(pos, 2i) = sin(pos/10000^{2i/d_model}), PE(pos, 2i+1) = cos(pos/10000^{2i/d_model}).
  "The wavelengths form a geometric progression from 2π to 10000 · 2π."
- Why sinusoids: "we hypothesized it would allow the model to easily learn to attend by relative
  positions, since for any fixed offset k, PE_{pos+k} can be represented as a linear function of
  PE_pos."
- Learned positions: "We also experimented with using learned positional embeddings [8] instead, and
  found that the two versions produced nearly identical results (see Table 3 row (E))." Next: "We chose
  the sinusoidal version because it may allow the model to extrapolate to sequence lengths longer than
  the ones encountered during training." Table 3 row (E): BLEU 25.7 vs base 25.8.
- Confidence: high ("nearly identical" is from v2 onward; see correction 3).

**P2. Without positions, self-attention is permutation-equivariant.**
- Yun, Bhojanapalli, Rawat, Reddi & Kumar (2020), "Are Transformers universal approximators of
  sequence-to-sequence functions?", *ICLR 2020*, arXiv:1912.10077, §2, p. 3: a function is permutation
  equivariant "if for any permutation matrix P, we have f(XP) = f(X)P; i.e., if we permute the columns of
  X, then the columns of f(X) are permuted in the same way." Next: "A Transformer block is permutation
  equivariant". Claim 1 states it; Section A proves it. Abstract: "using positional
  encodings, we circumvent the restriction of permutation equivariance".
- Lee, Lee, Kim, Kosiorek, Choi & Teh (2019), "Set Transformer", *ICML 2019*, PMLR 97,
  arXiv:1810.00825, §3.1: "Property 1. Both SAB(X) and ISAB_m(X) are permutation equivariant." (SAB is
  their self-attention block.)
- Parikh et al. 2016 (Q9) got strong results "without relying on any word-order information".
- What it means for the toy: shuffle the input words and each word's output is the same vector, just in
  the shuffled place. "The cat chased the dog" and "the dog chased the cat" give each word the same
  output. Confidence: high.

**P3. The scope inside P2: unmasked self-attention.** A causal mask (each word may look only at earlier
words) breaks the symmetry. Haviv, Ram, Press, Izsak & Levy (2022), "Transformer Language Models without
Positional Encodings Still Learn Positional Information", *Findings of EMNLP 2022*, arXiv:2203.16634,
abstract: "LMs without any explicit positional encoding are still competitive with standard models";
"We conjecture that causal attention enables the model to infer the number of predecessors that each
token can attend to, thereby approximating its absolute position." So "no positional encoding = no word
order at all" holds for unmasked (encoder-style) self-attention, which is what Toy 12.2 shows.
Confidence: high (abstract read).

---

## 8. Attention weights as explanations (Toys 12.1 and 12.2)

**X1. Jain & Wallace (2019), "Attention is not Explanation."** *NAACL-HLT 2019*, pp. 3543–3556,
https://aclanthology.org/N19-1357/. Abstract: "learned attention weights are frequently uncorrelated with
gradient-based measures of feature importance, and one can identify very different attention
distributions that nonetheless yield equivalent predictions." Next: "Our findings show that standard
attention modules do not provide meaningful explanations and should not be treated as though they do."
Scope:
"We predominantly consider a Bi-RNN" encoder (p. 3544), on text classification, QA and NLI.
Confidence: high.

**X2. Wiegreffe & Pinter (2019), "Attention is not not Explanation."** *EMNLP-IJCNLP 2019*, pp. 11–20,
https://aclanthology.org/D19-1002/. Abstract: "We challenge many of the assumptions underlying this work,
arguing that such a claim depends on one's definition of explanation, and that testing it needs to take
into account all elements of the model." And: "prior work does not disprove the usefulness of attention
mechanisms for explainability." Their tests are for "attention mechanisms in RNN models." Confidence:
high.

**X3. The balanced takeaway (my synthesis of X1–X2 and Q8).** Attention weights show where a layer
mixed information from. Whether they explain a decision depends on what you mean by "explain" and has
to be tested, not assumed. Both papers studied RNN models with one attention layer; a transformer has
many heads in many layers. Safe copy: "The weights show where this head looked. That's a clue, not a
full explanation of why the model answered as it did." Confidence: high for the sources; the synthesis
is mine.

---

## 9. Scale: real models are vastly bigger (Toys 3.5 and 12.2)

**S1. GPT-3.** Brown et al. (2020), "Language Models are Few-Shot Learners", arXiv:2005.14165 (v1 28 May
2020; quoted from v4, 22 Jul 2020), Table 2.1, p. 8. Row as printed: "GPT-3 175B or "GPT-3" 175.0B 96
12288 96 128 3.2M 0.6 × 10⁻⁴" under the columns n_params, n_layers, d_model, n_heads, d_head, batch
size, learning rate. So 175 billion parameters, 96 layers, d_model 12,288, 96 heads of size 128. §2.1:
"All models use a context window of n_ctx = 2048 tokens." Caption: "All models were trained for a total
of 300 billion tokens." Confidence: high.

**S2. BERT-base.** Devlin, Chang, Lee & Toutanova (2019), "BERT: Pre-training of Deep Bidirectional
Transformers for Language Understanding", *NAACL-HLT 2019*, pp. 4171–4186,
https://aclanthology.org/N19-1423/, §3, p. 4173: "BERT_BASE (L=12, H=768, A=12, Total Parameters=110M)
and BERT_LARGE (L=24, H=1024, A=16, Total Parameters=340M)", where L is layers, H hidden size, A
self-attention heads. Confidence: high.

**S3. For comparison in the toys:** original transformer base ~65M parameters, 8 heads of 64 dimensions
(Q4, Q6); Google News word vectors 300 dimensions for 3 million words and phrases (W7). The toys use 2D
vectors and a handful of words. Confidence: high.

---

## 10. History drawers (one or two per toy)

**H1 (Toy 3.5). The paper that was turned away, and the award ten years later.**
- Mikolov's own account, a Facebook post from mid-December 2023, read in two independent copies: a
  verbatim English copy (https://pastebin.com/StEkp0YT) and a Chinese rendering by Synced (机器之心),
  17 Dec 2023, linking to his Facebook page (https://juejin.cn/post/7313042225863983158). The original
  is behind Facebook's login wall. Quote (English copy): "Yesterday we received a Test of Time Award at
  NeurIPS for the word2vec paper from ten years ago. I'm really happy about it! I think it's the first
  "best paper" type of award I ever received." Then: "In fact, the original word2vec paper was rejected
  at the first ICLR conference in 2013 (despite the acceptance rate of around 70%), so it made me think
  how difficult it is for reviewers to predict future impact of research papers."
- What the record shows: ICLR 2013 lists the paper among its accepted **workshop** papers (W1), and the
  award went to the NIPS 2013 follow-up (W6). The "original word2vec paper" in his post is 2013a.
- On the code, same post: "The code ended up being over-optimized because I was waiting for many months
  for approval to publish it".
- Confidence: medium (two consistent secondary copies of a social post). Copy should say "Mikolov later
  wrote that…". The ~70% acceptance figure is his; not checked (Low list).

**H2 (Toy 12.1). How attention got its name: Bahdanau's email.** Andrej Karpathy, post on X, **3 Dec
2024**, sharing "personal email correspondence with the author @DBahdanau ~2 years ago, published here and
now (with permission)"; read via Thread Reader,
https://threadreaderapp.com/thread/1864023344435380613.html. Bahdanau's email, verbatim:
- "So I started thinking about how to avoid the bottleneck between encoder and decoder RNN."
- "So one day I had this thought that it would be nice to enable the decoder RNN to learn to search where
  to put the cursor in the source sequence. This was sort of inspired by translation exercises that
  learning English in my middle school involved. Your gaze shifts back and forth between source and
  target sequence as you translate."
- "I expressed the soft search as softmax and then weighted averaging of BiRNN states. It worked great
  from the very first try to my great excitement. I called the architecture RNNSearch".
- "As it later turned out, the name was not great. The better name (attention) was only added by Yoshua
  to the conclusion in one of the final passes." (On "conclusion", see T4 and correction 2.)
- On credit: "the invention of "differentiable and data-dependent weighted average" in Yoshua's lab in
  Montreal was independent from Neural Turing Machines, Memory Networks, as well as some relevant cog-sci
  papers"; and "I don't think that this idea would wait for any more time before being discovered."
- He came as an intern after a first year of MSc at Jacobs University; the cursor idea had to fit "the
  remaining 5 weeks of my internship".
- Confidence: medium (a privately shared email published by a third party, read through a thread
  unroller). Copy: "Bahdanau later recalled…"; avoid "Bengio named attention in the conclusion".

**H3 (Toy 3.5). The donkey and the law.** Firth's own example on p. 11 is the word *ass* in "You silly
ass!" and "Don't be such an ass!" (M2). For law students, the old maxim *noscitur a sociis*, a word is
known by its neighbours (M3, medium). For nursing students, Harris's oculist vs eye-doctor vs lawyer
example (M1).

**H4 (Toy 3.5). A cat in the bedroom, 2003.** Bengio et al. (2003), §1.1, pp. 1139–1140, explaining why
feature vectors generalize: "if we knew that dog and cat played similar roles (semantically and
syntactically) … we could naturally generalize (i.e. transfer probability mass) from The cat is walking
in the bedroom to A dog was running in a room". Confidence: high. A natural link to a cat corpus.

**H5 (Toy 12.2). Everything except attention.** Karpathy's framing, same post as H2 (medium, opinion):
"the core contribution of the Attention is All You Need paper that introduced the Transformer neural net
is deleting everything *except* Attention", while crediting "positional encodings, scaled attention,
multi-headed attention". The paper's own abstract (high): "a new simple network architecture, the
Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely."

---

## 11. For the pages: safe sentences

Toy 3.5 (Words Near Words)
- "Skip-gram learns by guessing which words turn up near each word. Mikolov and colleagues at Google
  introduced it, with CBOW, in 2013." (W1)
- "Negative sampling, added in a second 2013 paper, swaps the guess-every-word step for a simpler task:
  tell a real neighbour from a few randomly drawn words." (W2, W4)
- "Each step pulls a word toward the words seen near it and pushes it away from the random ones. Words
  that share neighbours get pulled the same way, so they end up close." (W4; derivation, W10)
- "Training compares words with dot products; finding a word's neighbours usually uses cosine
  similarity." (W3, W12)
- "The idea is older than the code. In 1954 Zellig Harris wrote that 'difference of meaning correlates
  with difference of distribution.' In 1957 J. R. Firth wrote, 'You shall know a word by the company it
  keeps!'" (M1, M2)
- "Real word vectors have hundreds of dimensions; Google's public set has 300 for 3 million words and
  phrases. Ours have two so you can see them." (W7, W15)
- "The directions on this map mean nothing by themselves. Spin or flip it and the training would score
  it the same; what matters is who sits near whom." (W14)
- "On a corpus this small, a different random start can give a different map." (B3)
- "Vectors learned from real text also learn its stereotypes." (B1, B2)
- "'King − man + woman ≈ queen' works only roughly, and the usual demo isn't allowed to answer 'king'."
  (W8, W9)

Toy 12.1 (Where to Look)
- "In 2014 Bahdanau, Cho and Bengio let a translation network look back at every word of the source
  sentence, with softmax weights for how much to use each one." (T1, T3)
- "They introduced it to get past a bottleneck: squeezing a whole sentence into one fixed-length
  vector." (T2)
- "Their scores came from a small learned network. The plain dot-product score in this toy is a simpler
  choice that Luong, Pham and Manning compared in 2015." (T3, T6)
- "The weights add up to 1, so the result is a weighted mix of the values." (T3, Q1)
- "The weights show where the model looked. That's a clue, not a full explanation." (X1–X3)

Toy 12.2 (Queries, Keys and Values)
- "Each word makes a query, a key and a value. A word's query is compared with every key; the softmax of
  those scores says how much of each value to mix in." (Q1, Q2)
- "Vaswani and colleagues divided the scores by √d_k. They suspected big dot products would push the
  softmax into a flat region where learning stalls." (Q3)
- "Without position information, self-attention can't tell 'the cat chased the dog' from 'the dog chased
  the cat'. That's why transformers add positional encodings." (P1, P2)
- "Several heads run side by side, each with its own projections, so each can look for something
  different." (Q4)
- "The original transformer used 8 heads of 64 numbers each; GPT-3 used 96 heads of 128 across 96
  layers." (Q4, S1)

---

## Commonly misstated (the copy avoids these)

1. **"Bahdanau used dot-product attention."** Their score was a small tanh network, v_aᵀ tanh(W_a s +
   U_a h): additive attention (T3, Q2).
2. **"Attention was invented in 2017" / "Vaswani et al. invented attention."** Bahdanau et al. posted
   theirs on 1 Sep 2014 and Vaswani et al. cite it as "additive attention [2]"; soft focusing also
   appears in Graves 2013, Mnih et al. 2014 and Neural Turing Machines 2014 (T1, T5). Vaswani et al.
   introduced the Transformer, scaled dot-product attention and multi-head attention (Q2–Q4).
3. **"Bahdanau invented attention, full stop."** Bahdanau himself calls it independent of, and
   contemporaneous with, Graves and Weston's work, and "a nearly obvious idea" (H2). Safe: "introduced
   attention to neural machine translation".
4. **"Luong invented dot-product attention."** Luong et al. compared dot, general and concat scores
   (T6); cosine-based content addressing with a softmax was already in Neural Turing Machines (T5).
5. **"The √d_k scaling is proven necessary."** The paper says "We suspect" and gives a variance argument
   under independence assumptions (Q3).
6. **"Attention weights explain the model."** Contested, and tested mostly on RNN models (X1–X3).
7. **"Self-attention knows word order."** Unmasked self-attention is permutation-equivariant; order comes
   from positional encodings (P1–P2). The reverse overstatement, "no positions means no order ever", is
   also wrong for causal models (P3).
8. **"Multi-head attention means more heads is always better."** Too many heads hurt in their ablation
   (Q4).
9. **"Sinusoidal positions beat learned ones."** "Nearly identical results"; sinusoids were chosen for
   possible extrapolation (P1).
10. **"The first word2vec paper introduced negative sampling."** 2013a used hierarchical softmax and never
    mentions negative sampling; NEG is in 2013b (W1–W2).
11. **"The 2013 NIPS paper introduced word2vec."** It introduced negative sampling, subsampling and
    phrases; CBOW and skip-gram came in 2013a (W1, W2, W6). The NeurIPS blog itself compresses this.
12. **"word2vec won the NeurIPS Test of Time Award for the ICLR paper."** The award went to the NIPS
    2013 paper (W6).
13. **"King − man + woman = queen."** "Close to" queen, and only when the search excludes the input words;
    otherwise the answer is usually "king" (W8–W9). The first published version used RNN language-model
    vectors, not word2vec (W8).
14. **"Analogies prove (or measure) bias."** Bias in embeddings is documented (B1–B2), but the analogy
    method is a poor instrument for it (W9).
15. **"Dimensions of word vectors have meanings."** Axes are arbitrary up to rotation (W14).
16. **"Words that appear next to each other get similar vectors."** Words that share neighbours do. The
    objective scores a word's input vector against its neighbours' output vectors (W3, W4; W10's PMI
    rows).
17. **"word2vec understands meaning."** It learns from co-occurrence. Even its authors' "a non-obvious
    degree of language understanding" (2013b, p. 2) is loose; Bender & Koller (2020, ACL, pp. 5185–5198,
    https://aclanthology.org/2020.acl-main.463/) argue "a system trained only on form has a priori no way
    to learn meaning" (a position paper; one side of a live debate). Safe: "captures which words keep the
    same company".
18. **"word2vec is a deep network."** No hidden layer; log-linear (W13).
19. **Harris "proposed the distributional hypothesis that words in similar contexts have similar
    meanings."** His words: "difference of meaning correlates with difference of distribution"; the label
    and the paraphrase are later (M1).
20. **Firth's line quoted as "a word is characterized by the company it keeps" or credited to
    Wittgenstein.** Exact text: "You shall know a word by the company it keeps!", Firth 1957, p. 11; the
    Wittgenstein quote precedes it (M2).
21. **"Bengio named attention in the paper's conclusion."** Bahdanau's recollection says so; the paper
    has the word in §3.1 (T4, H2).
22. **"Karpathy shared the email in 2022."** He posted it on 3 Dec 2024 (H2).

---

## What I couldn't check

- **Aggarwal's chapter bodies** (§3.6, §12.2): his notation, whether he presents √d_k scaling,
  sinusoidal or learned positions, or which attention score he draws in §12.2.4. Titles and pages only
  (A1).
- **ICLR 2013 reviews and decision record.** OpenReview's API and forum pages returned a "Challenge
  verification required" block. The workshop listing is verified; the reviews ("strong reject" claims
  in secondary posts) are not.
- **Mikolov's original Facebook post** (login wall). Read through a verbatim English copy and Synced's
  Chinese rendering (H1).
- **Karpathy's post on X directly.** Read through Thread Reader App (H2).
- **"Alex Graves' NMT paper"** in Bahdanau's email: unclear which paper he means. Karpathy links
  Neural Turing Machines instead. Not pinned down.
- **Hinton (1986)** "Learning distributed representations of concepts": cited via Bengio et al.; text
  not read (W11).
- **Firth's essay end page** (pp. 1–32 is the usual citation); verified p. 11 only (M2).
- **Broom (1845)** on *noscitur a sociis*: via Quote Investigator only (M3).
- **Conventional page ranges** "3111–3119" (Mikolov 2013b) and "5998–6008" (Vaswani 2017): not shown on
  the NeurIPS proceedings pages, whose BibTeX leaves pages blank.
- **Bolukbasi et al.'s published full text**: abstract from the NIPS page; w2vNEWS details from arXiv v1.
- **Mikolov 2013a's v1 analogy code behaviour**: Nissim et al. describe the code; I compared only the
  paper's wording across versions (W12).

## Low / unverified (not for the pages)

- **ICLR 2013 acceptance rate "around 70%"**: Mikolov's figure in his post; not checked.
- **"Strong reject" reviews** for 2013a and "rejected for ignoring word order": secondary posts
  (cspaper.org, aiwiki); not checked against OpenReview.
- **"word2vec was likely the first widely known AI project that Google open-sourced"**: Mikolov's claim,
  same post. Not checked.
- **Mikolov on GloVe and on seq2seq credit** (same post) and Socher's reply: a priority dispute, not for
  the pages.
- **Where the names query/key/value came from**: plausibly the memory-network and NTM lineage (Q7, T5);
  Vaswani et al. never say.
- **The word2vec code release date** (30 Jul 2013) is the Google Code archive's creation timestamp, not
  an announcement (W7).
- **GPT-3 Table 2.1's 13B row prints d_model "5140"**, probably a typo for 5120; not checked, not needed.
- **Bahdanau's "8 years ago" in the email** implies about 2022, consistent with Karpathy's "~2 years
  ago"; exact email date unknown.
