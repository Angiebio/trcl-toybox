# Facts packet: Toys 10.1 and 10.2 ("Who Knows Whom", "Neighborhood Watch")

*v1.0 · 24 Dec 2026 · fact desk for the graph builder. This file holds sources, not copy. Every fact
below was checked against the source named, on 24 Dec 2026, unless its confidence line says
otherwise. Small numerical checks I ran myself (numpy, on the 78-edge karate graph) are marked
"my check"; they support the plain-math facts and are not citations.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote
it. **Medium**: a reliable secondary source, or a primary source seen only in part. **Low /
unverified**: collected at the end; not for the pages.

**Reading notes.** Kipf & Welling 2017 (arXiv v4), Hamilton, Ying & Leskovec 2017 (arXiv v4 and the
NeurIPS proceedings PDF, whose text is identical), Li, Han & Wu 2018 (arXiv v1), Xu et al. 2019 (arXiv
v3), Gilmer et al. 2017 (arXiv v2, with PMLR's own metadata), Oono & Suzuki 2020 (arXiv v5) and Rusch,
Bronstein & Mishra 2023 (arXiv v1) were read from the PDF text layer. Text layers drop superscripts,
hats and tildes, so I write formulas in plain notation and checked each against the paper's own prose
definitions; Kipf's Table 3 was cross-checked on the ar5iv HTML rendering, and Li et al.'s Theorem 1
was read off the rendered page image. Kipf's 2016 blog post and Hamilton's 2020 book (the author's
free pre-publication PDF) were read in full where quoted. Scarselli et al. 2009 was read in a
full-text copy of the IEEE article on a lab reading-list site; cite the IEEE DOI. **Zachary 1977 could
not be read**: JSTOR and the University of Chicago Press pages refuse automated access, and the one
open copy I found returned an error. Its abstract comes from Semantic Scholar and OpenAlex; its data
and labels come from four machine-readable copies (F7.5–F7.7), and the story of the club from
secondary sources, marked Medium. DeGroot 1974 and Gori et al. 2005: abstracts via OpenAlex only.
Aggarwal: contents, index, bibliography, the chapter-10 reference list and the free first two pages
(361–362) only; I don't copy the book's text here.

**Corrections to the brief's citations and wording.**
1. **"Unnormalized A changes the scale of the features" is in Kipf's 2016 blog post, not the ICLR
   paper.** The paper motivates the renormalization trick differently: the operator I + D^{-1/2}AD^{-1/2}
   "has eigenvalues in the range [0, 2]", so repeating it "can therefore lead to numerical
   instabilities and exploding/vanishing gradients" (F2.2, F2.3).
2. **Kipf & Welling's karate-club classes were four communities "obtained via modularity-based
   clustering (Brandes et al., 2008)", not the club's real two-way split.** They state the graph as
   "34 nodes, connected by 154 (undirected and unweighted) edges", which is not the standard 78
   (F2.7, F7.4).
3. **Li, Han & Wu's convergence theorem is about the smoothing operator alone**, with no weight
   matrices and no nonlinearity; its condition is "no bipartite components" (self-loops guarantee
   that), and the limit is per connected component. Their printed formula for the symmetric case has
   D^{-1/2} where their own prose (and the math) give the square root of degree, D^{1/2} (F4.4).
4. **Zachary's misclassified member is #9, not #3.** Node 3 is the one Girvan & Newman's 2002
   algorithm misplaced (F7.8). The DOI 10.1086/jar.33.4.3629752 is right (Crossref). The standard
   unweighted network has 78 edges; a 77-edge version exists because the published matrix is not
   symmetric for members 23 and 34 (F7.4).
5. **Scarselli et al. 2009 is *IEEE Transactions on Neural Networks* 20(1):61–80, January 2009**
   (first published online 9 December 2008). Aggarwal's list prints "IEEE TNNLS, 20(1), pp. 61–80,
   2008"; the journal took the TNNLS name later (F1.3, F6.2).
6. **Gilmer et al. is PMLR 70:1263–1272** (PMLR metadata). Xu et al.'s reference list prints
   "pp. 1273–1272" (F6.1).
7. **The GraphSAGE arXiv and NeurIPS texts both contain a typo**: "the convolutional aggregator does
   concatenate" should read "does not"; the sentence before says it "does not perform the
   concatenation operation" (F3.4).
8. **Gori, Monfardini & Scarselli 2005** is in *Proceedings of IJCNN 2005* (Montréal), vol. 2,
   pp. 729–734, DOI 10.1109/IJCNN.2005.1555942 (Crossref; Crossref gives no issue date and OpenAlex
   dates the record 2006). Write "2005" for the conference (F6.3).
9. **Two wrong records circulate for Zachary 1977**: Semantic Scholar has merged it with an unrelated
   2017 arXiv paper (1707.03587, on cooperative game theory), and Wikipedia's citation carries that
   arXiv link. Don't cite the arXiv number (F7.1).

---

## 1. The textbook pointers (Aggarwal, 2nd ed.)

**F1.1 Chapter 10 section numbers, titles and start pages.** Springer's free front matter,
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 (Contents p. XIX, read 24 Dec 2026).
Chapter 10 is "Graph Neural Networks", pp. 361–387 (Springer chapter page metadata,
https://link.springer.com/chapter/10.1007/978-3-031-29642-0_10, DOI
[10.1007/978-3-031-29642-0_10](https://doi.org/10.1007/978-3-031-29642-0_10)). Chapter 11 starts
p. 389.

| Section | Title as printed | Starts p. | Toy |
|---|---|---|---|
| 10.1 | Introduction | 361 | (both, background) |
| 10.2 | Node Embeddings with Conventional Architectures | 362 | |
| 10.2.1 | Adjacency Matrix Representation and Feature Engineering | 364 | |
| 10.3 | Graph Neural Networks: The General Framework | 364 | 10.1 |
| 10.3.1 | The Neighborhood Function | 368 | 10.1 |
| 10.3.2 | Graph Convolution Function | 368 | 10.2 |
| 10.3.3 | GraphSAGE | 369 | 10.2 |
| 10.3.4 | Handling Edge Weights | 371 | (10.2, if weighted ties) |
| 10.3.5 | Handling New Vertices | 371 | (10.2, GraphSAGE's inductive side) |
| 10.3.6 | Handling Relational Networks | 372 | |
| 10.3.7 | Directed Graphs | 373 | |
| 10.3.8 | Gated Graph Neural Networks | 373 | |
| 10.3.9 | Comparison with Image Convolutional Networks | 374 | |
| 10.4 | Backpropagation in Graph Neural Networks | 375 | (10.2, if the challenge trains) |
| 10.5 | Beyond Nodes: Generating Graph-Level Models | 377 | |
| 10.6 | Applications of Graph Neural Networks | 382 | |
| 10.7 / 10.8 / 10.9 | Summary / Bibliographic Notes and Software Resources / Exercises | 384 / 384 / 385 | |

- Elsewhere in the book: §3.7 "Simple Neural Architectures for Graph Embeddings" (p. 110, with 3.7.1
  "Handling Arbitrary Edge Counts" p. 111 and 3.7.2 "Beyond One-Hop Structural Models" p. 112), and
  §12.2.8 "Attention Mechanisms in Graphs" (p. 458).
- The free preview (pp. 361–362) gives the chapter's own map: the specific GNN architecture for node
  embedding is introduced in §10.3, backpropagation in §10.4, whole-graph embedding in §10.5. Its
  example of a graph is a social network in which "a node is a user, and an edge is a friendship
  link". Its notation: adjacency matrix A, and A(i) for the set of nodes incident on node i.
- Confidence: high for numbers, titles and pages; chapter body not read beyond pp. 361–362.

**F1.2 Which sections match the toys, and the registry.**
- **10.1 "Who Knows Whom" → §10.3 (pp. 364–368), especially §10.3.1 (p. 368).** §10.3 is the general
  framework (the book's own map says the GNN architecture "is introduced in section 10.3"), and four
  of its pages come before the first subsection. The registry's "§10.3" is **right**. A more precise
  pointer, if wanted: "§10.3 (pp. 364–368) and §10.3.1".
- **10.2 "Neighborhood Watch" → §10.3.2–10.3.3 (pp. 368–371).** The titles match exactly (graph
  convolution, GraphSAGE). The registry's "§10.3.2–10.3.3" is **right**. Add §10.3.4 only if the toy
  uses weighted ties (e.g. Zachary's interaction counts), and §10.4 only if the karate challenge
  trains weights.
- Confidence: high for titles and pages; medium for the fit, since I couldn't read the section
  bodies (for example, whether §10.3.2 states the symmetric normalization).

**F1.3 What the book covers on the toys' specific topics** (contents, index pp. 525–529, the
book-wide bibliography and the chapter-10 reference list on the Springer page; section numbers only).
- **GraphSAGE**: §10.3.3; index "GraphSAGE, 369". Chapter 10 cites Hamilton, Ying & Leskovec,
  "Inductive representation learning on large graphs. NeurIPS, pp. 1024–1034, 2017".
- **Graph convolution / Kipf & Welling**: §10.3.2; the index prints "Graph Convolutional Function,
  368" (the contents say "Graph Convolution Function"). Chapter 10 cites Kipf & Welling as
  "arXiv:1609.02907, 2016" with the code link.
- **Over-smoothing**: not in the contents or the index. Chapter 10's reference list includes Q. Li,
  Z. Han & X.-M. Wu, "Deeper insights into graph convolutional networks for semi-supervised learning.
  AAAI, 2018" and G. Li, Müller, Thabet & Ghanem, "Deepgcns: Can gcns go as deep as cnns? CVPR,
  pp. 9267–9276, 2019", so the text likely touches depth somewhere; I couldn't see where.
- **Karate club**: not in the index; **Zachary 1977 is not in the book's bibliography**. The book
  very probably does not use it.
- Also cited in chapter 10: Gilmer et al. (ICML 2017), Scarselli et al. (printed "IEEE TNNLS, 20(1),
  pp. 61–80, 2008"; see correction 5), Veličković et al. (GAT, arXiv 2017), Wu et al. "Simplifying
  graph convolutional networks" (2019). **Not** in the bibliography: Xu et al. 2019 (GIN), Oono &
  Suzuki 2020, DeGroot 1974, Gori et al. 2005.
- Confidence: high for what the lists and index contain; absence from an index is not proof of
  absence from the text.

**F1.4 Chapter 10 is new in the second edition.** Preface (free front matter, p. IX): "Chapter 10 on
graph neural networks is entirely new." There is no first-edition equivalent to point to.
Confidence: high.

---

## 2. Kipf & Welling 2017, the graph convolutional network (Toys 10.1 and 10.2)

Kipf, T. N. & Welling, M. (2017). Semi-Supervised Classification with Graph Convolutional Networks.
*ICLR 2017.* arXiv [1609.02907](https://arxiv.org/abs/1609.02907) (v4, 22 Feb 2017, header "Published
as a conference paper at ICLR 2017"). I could not open the OpenReview record (it serves a challenge
page to automated clients). Companion: Kipf, T. "Graph Convolutional Networks", blog post, 30 September
2016, https://tkipf.github.io/graph-convolutional-networks/.

**F2.1 The propagation rule.** §2, Eq. 2: H^(l+1) = σ( D̃^{-1/2} Ã D̃^{-1/2} H^(l) W^(l) ). "Here, Ã =
A + I_N is the adjacency matrix of the undirected graph G with added self-connections. I_N is the
identity matrix, D̃_ii = Σ_j Ã_ij and W^(l) is a layer-specific trainable weight matrix. σ(·) denotes
an activation function, such as the ReLU(·) = max(0, ·)." Their worked model is two layers (§3.1,
Eq. 9): Z = softmax( Â ReLU( Â X W^(0) ) W^(1) ), with Â = D̃^{-1/2} Ã D̃^{-1/2} computed once
beforehand. Confidence: high.

**F2.2 The "renormalization trick".** §2.2: the first-order filter with one parameter is θ (I_N +
D^{-1/2} A D^{-1/2}) x (Eq. 7). "Note that I_N + D^{-1/2}AD^{-1/2} now has eigenvalues in the range
[0, 2]. Repeated application of this operator can therefore lead to numerical instabilities and
exploding/vanishing gradients when used in a deep neural network model. To alleviate this problem,
we introduce the following renormalization trick: I_N + D^{-1/2}AD^{-1/2} → D̃^{-1/2}ÃD̃^{-1/2}, with
Ã = A + I_N and D̃_ii = Σ_j Ã_ij." Confidence: high.

**F2.3 The scale argument is the blog's.** Blog: "multiplication with A means that, for every node, we
sum up all the feature vectors of all neighboring nodes but not the node itself (unless there are
self-loops in the graph). We can "fix" this by enforcing self-loops in the graph: we simply add the
identity matrix to A. The second major limitation is that A is typically not normalized and therefore
the multiplication with A will completely change the scale of the feature vectors (we can understand
that by looking at the eigenvalues of A). Normalizing A such that all rows sum to one, i.e. D^{-1}A,
where D is the diagonal node degree matrix, gets rid of this problem. Multiplying with D^{-1}A now
corresponds to taking the average of neighboring node features. In practice, dynamics get more
interesting when we use a symmetric normalization, i.e. D^{-1/2}AD^{-1/2} (as this no longer amounts
to mere averaging of neighboring nodes)." Confidence: high (blog, not the paper).
- My check: on the karate graph the largest eigenvalue of A + I is about 7.73, so plain summing with
  self-loops multiplies typical values by roughly 7.7 per round (from values 0–10 to about 10^9
  after 10 rounds). Standard linear algebra; not a quotation.

**F2.4 K layers see K hops.** §2.1, of the Chebyshev filter: "this expression is now K-localized since
it is a Kth-order polynomial in the Laplacian, i.e. it depends only on nodes that are at maximum K
steps away from the central node (Kth-order neighborhood)." §2.2: "Successive application of filters
of this form then effectively convolve the kth-order neighborhood of a node, where k is the number of
successive filtering operations or convolutional layers in the neural network model." §7.2: "we
implicitly assume locality (dependence on the Kth-order neighborhood for a GCN with K layers)".
Blog, of the 3-layer karate demo: "The 3-layer GCN now performs three propagation steps during the
forward pass and effectively convolves the 3rd-order neighborhood of every node (all nodes up to 3
"hops" away)." Confidence: high.

**F2.5 Self and neighbors weigh the same in a GCN; Kipf & Welling say so.** §7.2 "Limiting
assumptions": "we implicitly assume locality ... and equal importance of self-connections vs. edges
to neighboring nodes. For some datasets, however, it might be beneficial to introduce a trade-off
parameter λ in the definition of Ã: Ã = A + λI_N." (Eq. 11). Their Table 3 compares propagation models
(mean test accuracy over 100 random initializations, Citeseer / Cora / Pubmed):

| Propagation model (Table 3) | Citeseer | Cora | Pubmed |
|---|---|---|---|
| 1st-order model, X Θ0 + D^{-1/2}AD^{-1/2} X Θ1 (separate self and neighbor weights) | 68.3 | 80.0 | 77.5 |
| Single parameter, (I + D^{-1/2}AD^{-1/2}) X Θ | 69.3 | 79.2 | 77.4 |
| Renormalization trick, D̃^{-1/2}ÃD̃^{-1/2} X Θ | 70.3 | 81.5 | 79.0 |
| 1st-order term only, D^{-1/2}AD^{-1/2} X Θ | 68.7 | 80.5 | 77.8 |
| Multi-layer perceptron, X Θ (no graph) | 46.5 | 55.1 | 71.4 |

Chebyshev K = 3: 69.8 / 79.5 / 74.4; K = 2: 69.6 / 81.2 / 73.8. Confidence: high (PDF and ar5iv agree).
- Reading for the page: the "one weight for self, one for neighbors" form is in Kipf & Welling's own
  table (the 1st-order model), and on these three datasets the shared-weight renormalized version did
  slightly better. That is a result on three citation graphs, not a general law.

**F2.6 The karate club, untrained (Appendix A.1, Figure 3).** "From the analogy with the
Weisfeiler-Lehman algorithm, we can understand that even an untrained GCN model with random weights
can serve as a powerful feature extractor for nodes in a graph. As an example, consider the following
3-layer GCN model: Z = tanh(Â tanh(Â tanh(Â X W^(0)) W^(1)) W^(2)), with weight matrices W^(l)
initialized at random using the initialization described in Glorot & Bengio (2010)." "We apply this
model on Zachary's karate club network (Zachary, 1977). This graph contains 34 nodes, connected by 154
(undirected and unweighted) edges. Every node is labeled by one of four classes, obtained via
modularity-based clustering (Brandes et al., 2008)." "We take a featureless approach by setting X =
I_N ... Note that nodes are randomly ordered (i.e. ordering contains no information). Furthermore, we
choose a hidden layer dimensionality of 4 and a two-dimensional output". "Figure 3b shows a
representative example of node embeddings (outputs Z) obtained from an untrained GCN model applied to
the karate club network. These results are comparable to embeddings obtained from DeepWalk (Perozzi et
al., 2014), which uses a more expensive unsupervised training procedure." Figure 3 caption: "Left:
Zachary's karate club network (Zachary, 1977), colors denote communities obtained via
modularity-based clustering (Brandes et al., 2008). Right: Embeddings obtained from an untrained
3-layer GCN model (Eq. 13) with random weights applied to the karate club network." Blog: "Remarkably,
the model produces an embedding of these nodes that closely resembles the community-structure of the
graph". Confidence: high.

**F2.7 The karate club, semi-supervised (Appendix A.2, Figure 4).** "we add a softmax layer on top of
our model (Eq. 13) and train using only a single labeled example per class (i.e. a total number of 4
labeled nodes). We train for 300 training iterations using Adam (Kingma & Ba, 2015) with a learning
rate of 0.01 on a cross-entropy loss." "The model succeeds in linearly separating the communities
based on minimal supervision and the graph structure alone." Figure 4 shows iterations 25, 50, 75,
100, 200 and 300; "Nodes of which labels were provided during training (one per class) are
highlighted (grey outline)." Blog: "We simply label one node per class/community". Confidence: high.
- **What this does and doesn't show** (for the pages): one representative run, shown as pictures; four
  communities from a clustering algorithm, not the club's real split or Zachary's factions; no
  accuracy number is reported for the karate club; "154 edges" is their count (78 is standard; 154 =
  2 × 77, which may mean the 77-edge version counted in both directions, but they don't say). A
  two-label "Mr. Hi vs. officers" challenge on the real split would be our own design, not a
  reproduction of their demo.

**F2.8 Depth (Appendix B, Figure 5).** 5-fold cross-validation on Cora, Citeseer, Pubmed, 1–10 layers,
with and without residual connections: "For the datasets considered here, best results are obtained
with a 2- or 3-layer model. We observe that for models deeper than 7 layers, training without the use
of residual connections can become difficult, as the effective context size for each node increases
by the size of its Kth-order neighborhood (for a model with K layers) with each additional layer.
Furthermore, overfitting can become an issue as the number of parameters increases with model depth."
They do not use the word "over-smoothing". Confidence: high.

---

## 3. Hamilton, Ying & Leskovec 2017, GraphSAGE (Toy 10.2)

Hamilton, W. L., Ying, R. & Leskovec, J. (2017). Inductive Representation Learning on Large Graphs.
*Advances in Neural Information Processing Systems 30 (NIPS 2017).* arXiv
[1706.02216](https://arxiv.org/abs/1706.02216) (v4, 10 Sep 2018, "Published in NIPS 2017; version with
full appendix and minor corrections"); proceedings page
https://papers.nips.cc/paper_files/paper/2017/hash/5dd9db5e033da9c6fb5ba83c7a7ebea9-Abstract.html (the
proceedings BibTeX gives no page numbers; Aggarwal cites pp. 1024–1034).

**F3.1 The update, as Algorithm 1 prints it.** Inputs include "depth K; weight matrices W^k,
k ∈ {1, ..., K}; non-linearity σ; differentiable aggregator functions AGGREGATE_k". Lines 4, 5 and 7:
h^k_N(v) ← AGGREGATE_k({h^{k-1}_u, ∀u ∈ N(v)}); h^k_v ← σ(W^k · CONCAT(h^{k-1}_v, h^k_N(v)));
h^k_v ← h^k_v / ‖h^k_v‖_2. Prose (§3.1): "After aggregating the neighboring feature vectors,
GraphSAGE then concatenates the node's current representation, h^{k-1}_v, with the aggregated
neighborhood vector, h^{k-1}_N(v), and this concatenated vector is fed through a fully connected layer
with nonlinear activation function σ". And: "The intuition behind Algorithm 1 is that at each
iteration, or search depth, nodes aggregate information from their local neighbors, and as this
process iterates, nodes incrementally gain more and more information from further reaches of the
graph." Confidence: high.

**F3.2 "Concatenate, then multiply by W" is the same as one weight for self and one for neighbors.**
Splitting W^k column-wise into [W_self | W_neigh] gives W^k · CONCAT(h_v, h_N(v)) = W_self h_v +
W_neigh h_N(v); the paper's "W^k · CONCAT(...)" fed through "a fully connected layer" supports reading
it this way (my algebra). Hamilton's own textbook writes the basic GNN in exactly this two-matrix form:
"h_u^(k) = σ( W_self^(k) h_u^(k-1) + W_neigh^(k) Σ_{v∈N(u)} h_v^(k-1) + b^(k) )" (Eq. 5.7), and
"UPDATE(h_u, m_N(u)) = σ(W_self h_u + W_neigh m_N(u))" (Eq. 5.9); "The concatenation-based skip
connection was proposed in the GraphSAGE framework" (§5.3.1). Source: Hamilton, W. L. (2020). *Graph
Representation Learning.* Synthesis Lectures on Artificial Intelligence and Machine Learning 14(3),
pp. 1–159 (now Springer, DOI [10.1007/978-3-031-01588-5](https://doi.org/10.1007/978-3-031-01588-5));
pre-publication PDF https://www.cs.mcgill.ca/~wlh/grl_book/files/GRL_Book.pdf. Confidence: high.

**F3.3 GraphSAGE offered several aggregators, not one.** §3.3: "We examined three candidate aggregator
functions": **mean** ("we simply take the elementwise mean of the vectors"), **LSTM** ("applying the
LSTMs to a random permutation of the node's neighbors"), and **pooling** ("each neighbor's vector is
independently fed through a fully-connected neural network; following this transformation, an
elementwise max-pooling operation is applied"). The experiments compare four variants:
GraphSAGE-GCN, -mean, -LSTM, -pool. Results summary (§4.3): "LSTM- and pooling-based aggregators
providing substantial gains over the mean- and GCN-based" ones. Confidence: high.

**F3.4 The mean aggregator and its relation to GCN.** §3.3: "The mean aggregator is nearly equivalent
to the convolutional propagation rule used in the transductive GCN framework [17]. In particular, we
can derive an inductive variant of the GCN approach by replacing lines 4 and 5 in Algorithm 1 with the
following: h^k_v ← σ(W · MEAN({h^{k-1}_v} ∪ {h^{k-1}_u, ∀u ∈ N(v)}))." (Eq. 2; footnote 4: "this
differs from Kipf et al's exact equation by a minor normalization constant"). "We call this modified
mean-based aggregator convolutional since it is a rough, linear approximation of a localized spectral
convolution [17]. An important distinction between this convolutional aggregator and our other
proposed aggregators is that it does not perform the concatenation operation in line 5 of Algorithm
1--i.e., the convolutional aggregator does concatenate [sic; read "does not"] the node's previous
layer representation ... This concatenation can be viewed as a simple form of a "skip connection" ...
and it leads to significant gains in performance (Section 4)." §4: "Since, the "convolutional" variant
of GraphSAGE is an extended, inductive version of Kipf et al's semi-supervised GCN [17], we term this
variant GraphSAGE-GCN." Confidence: high.
- So: GraphSAGE's convolutional variant puts the node in with its neighbors and averages (one shared
  weight, like GCN); the other variants keep self and neighbors separate (two weights, F3.2).

**F3.5 Neighbor sampling.** §3.1: "In this work, we uniformly sample a fixed-size set of neighbors,
instead of using full neighborhood sets in Algorithm 1, in order to keep the computational footprint
of each batch fixed." "we draw different uniform samples at each iteration, k". "Practically speaking
we found that our approach could achieve high performance with K = 2 and S1 · S2 ≤ 500". §4: "For all
the GraphSAGE variants we used rectified linear units as the non-linearity and set K = 2 with
neighborhood sample sizes S1 = 25 and S2 = 10". §4.4: "setting K = 2 provided a consistent boost in
accuracy of around 10-15%, on average, compared to K = 1; however, increasing K beyond 2 gave
marginal returns in performance (0-5%) while increasing the runtime by a prohibitively large factor of
10-100×". Confidence: high.

**F3.6 Inductive, the point of the paper.** Abstract: "most existing approaches require that all nodes
in the graph are present during training of the embeddings; these previous approaches are inherently
transductive and do not naturally generalize to unseen nodes. Here we present GraphSAGE, a general
inductive framework that leverages node feature information (e.g., text attributes) to efficiently
generate node embeddings for previously unseen data. Instead of training individual embeddings for
each node, we learn a function that generates embeddings by sampling and aggregating features from a
node's local neighborhood." Confidence: high.

---

## 4. Over-smoothing, and why plain averaging ends in one value (Toy 10.1)

Li, Q., Han, Z. & Wu, X.-M. (2018). Deeper Insights into Graph Convolutional Networks for
Semi-Supervised Learning. *Proceedings of the AAAI Conference on Artificial Intelligence* 32(1). DOI
[10.1609/aaai.v32i1.11604](https://doi.org/10.1609/aaai.v32i1.11604) (Crossref); arXiv
[1801.07606](https://arxiv.org/abs/1801.07606) ("AAAI-2018 Oral Presentation").

**F4.1 GCN's convolution is a kind of Laplacian smoothing.** Abstract: "we show that the graph
convolution of the GCN model is actually a special form of Laplacian smoothing, which is the key reason
why GCNs work, but it also brings potential concerns of over-smoothing with many convolutional
layers." Introduction: "If a GCN is deep with many convolutional layers, the output features may be
over-smoothed and vertices from different clusters may become indistinguishable. The mixing happens
quickly on small datasets with only a few convolutional layers, as illustrated by Fig. 2."
Confidence: high.

**F4.2 The smoothing, in words.** §3: Laplacian smoothing mixes "the features of the current vertex and
the features of its neighbors" under a weighting parameter; with the parameter at 1 the plain form is
Ŷ = D̃^{-1}ÃX, "the standard form of Laplacian smoothing", and replacing it with the symmetric version
gives Ŷ = D̃^{-1/2}ÃD̃^{-1/2}X, "exactly the graph convolution in Eq. (8). We thus call the graph
convolution a special form of Laplacian smoothing – symmetric Laplacian smoothing. Note that here the
smoothing still includes the current vertex's features, as each vertex has a self-loop and is its own
neighbor. The Laplacian smoothing computes the new features of a vertex as the weighted average of
itself and its neighbors'." Confidence: high.

**F4.3 Their karate-club demonstration (Figure 2).** "We apply GCNs with different number of layers on
the Zachary's karate club dataset (Zachary 1977), which has 34 vertices of two classes and 78 edges.
The GCNs are untrained with the weight parameters initialized randomly as in (Glorot and Bengio 2010).
The dimension of the hidden layers is 16, and the dimension of the output layer is 2. The feature
vector of each vertex is a one-hot vector." "Applying the smoothing once, the points are not
well-separated (Fig. 2a). Applying the smoothing twice, the points from the two classes are separated
relatively well. Applying the smoothing again and again, the points are mixed (Fig. 2c, 2d, 2e). As
this is a small dataset and vertices between two classes have quite a number of connections, the
mixing happens quickly." Caption: "Vertex embeddings of Zachary's karate club network with GCNs with
1,2,3,4,5 layers." Confidence: high.
- One untrained, randomly initialized run per depth, shown as pictures; it illustrates, it doesn't
  measure.

**F4.4 What they prove (Theorem 1), and under which conditions.** Read on the page image: "Theorem 1.
If a graph has no bipartite components, then for any w ∈ R^n, and α ∈ (0, 1], lim_{m→+∞} (I −
αL_rw)^m w = [1^(1), 1^(2), ..., 1^(k)]θ1, lim_{m→+∞} (I − αL_sym)^m w = D^{-1/2}[1^(1), 1^(2), ...,
1^(k)]θ2, where θ1 ∈ R^k, θ2 ∈ R^k, i.e., they converge to a linear combination of {1^(i)} and
{D^{-1/2}1^(i)} respectively." Here 1^(i) marks the i-th connected component. Their prose: "by
repeatedly applying Laplacian smoothing many times, the features of vertices within each connected
component of the graph will converge to the same values. For the case of symmetric Laplacian
smoothing, they will converge to be proportional to the square root of the vertex degree." And: "Note
that since an extra self-loop is added to each vertex, there is no bipartite component in the graph.
Based on the above theorem, over-smoothing will make the features indistinguishable and hurt the
classification accuracy." Confidence: high.
- **Conditions, stated plainly:** (a) the operator alone is repeated, with no weight matrices and no
  nonlinearity between steps; (b) no bipartite components, which self-loops guarantee; (c) the limit is
  one shared value per connected component, so separate friend groups keep separate values; (d) the
  theorem says nothing about how many layers it takes, only the limit.
- **A slip in the printed formula**: the prose's "square root of the vertex degree" is D^{1/2}, while
  the theorem and proof print D^{-1/2}. The prose is right: my check on the karate graph, repeating
  D̃^{-1/2}ÃD̃^{-1/2}, gives final values proportional to √(degree + 1) to within 3 × 10^{-10}. Quote
  the prose, not the formula.

**F4.5 Oono & Suzuki 2020: with weights and ReLU, but only for small enough weights.** Oono, K. &
Suzuki, T. (2020). Graph Neural Networks Exponentially Lose Expressive Power for Node Classification.
*ICLR 2020.* arXiv [1905.10947](https://arxiv.org/abs/1905.10947) (v5; header "Published as a conference
paper at ICLR 2020"). Abstract: "In the case of a GCN, we show that when its weights satisfy the
conditions determined by the spectra of the (augmented) normalized Laplacian, its output exponentially
approaches the set of signals that carry information of the connected components and node degrees
only for distinguishing nodes." "We show that when the Erdős – Rényi graph is sufficiently dense and
large, a broad range of GCNs on it suffers from the "information loss" in the limit of infinite layers
with high probability." Related work: "Several studies gave theoretical explanations of the
over-smoothing phenomena for linear GNNs (Li et al., 2018; Zhang, 2019; Zhao & Akoglu, 2020). We can
think of our theory as an extension of their results to non-linear GNNs." Confidence: high.
- **The condition matters.** The distance to the information-poor subspace shrinks like (sλ)^L, where s
  bounds the weights' largest singular values and λ comes from the graph's spectrum (Theorem 2). On
  the real citation graphs, "Theorem 2 gives a non-trivial result only when 1 ≤ sλ^{-1} < 1 + 3.62 ×
  10^{-3}", so they added random edges to make the graphs denser; they found that GCNs whose weights
  lay outside the region "outperform those inside the region in almost all configurations", and that
  during training "GCNs gradually increase s from the initial value and avoid the region" (§6.3).
  Confidence: high.
- Naming: Oono & Suzuki credit the term: "Li et al. (2018) reported that feature vectors on nodes in a
  graph go indistinguishable as we increase layers in several tasks. They named this phenomenon
  over-smoothing." Confidence: high that they say so; I did not search for earlier uses.

**F4.6 A recent survey (Rusch, Bronstein & Mishra 2023).** Rusch, T. K., Bronstein, M. M. & Mishra, S.
(2023). A Survey on Oversmoothing in Graph Neural Networks. arXiv
[2303.10993](https://arxiv.org/abs/2303.10993) (v1, preprint; I did not check for a journal version).
Abstract: "Node features of graph neural networks (GNNs) tend to become more similar with the increase
of the network depth. This effect is known as over-smoothing, which we axiomatically define as the
exponential convergence of suitable similarity measures on the node features." "we demonstrate that
mitigating over-smoothing is a necessary but not sufficient condition for building deep GNNs that are
expressive on a wide range of graph learning tasks." Their Fig. 1 (random input features, 128
channels): GCN, GAT and GraphSAGE "all three GNN architectures over-smooth", with the Dirichlet energy
reaching "machine-precision zero after a maximum of 64 layers". §5: simply adding a bias term keeps
the energy constant, yet "both models suffer similarly from drastic impairment of performance (in
terms of test accuracy) for increasing number of layers." The intro also names other limits of deep
GNNs: "graph bottlenecks (Alon & Yahav, 2021), over-squashing (Topping et al., 2021; Deac et al.,
2022), and over-smoothing". Confidence: high (preprint).

**F4.7 Hamilton's textbook definition.** *Graph Representation Learning* §5.3: "The essential idea of
over-smoothing is that after several iterations of GNN message passing, the representations for all
the nodes in the graph can become very similar to one another. This tendency is especially common in
basic GNN models and models that employ the self-loop update approach." §5.3.1: "Over-smoothing occurs
when node-specific information becomes "washed out" or "lost" after several iterations of GNN message
passing." Fixes he lists: concatenation and skip connections (GraphSAGE's concatenation among them),
gated updates, jumping-knowledge connections. Confidence: high.

**F4.8 The plain math a page can lean on: repeated neighbor averaging converges to one value.** Let
each cat replace its number with the average of itself and its friends: x ← P x with P = (D + I)^{-1}
(A + I). P is the transition matrix of a random walk that, at each step, picks uniformly among a
node's friends and itself. On a connected graph this walk is irreducible, and the self-loops make it
aperiodic, so:
- Levin, D. A. & Peres, Y., with Wilmer, E. L. (2017). *Markov Chains and Mixing Times*, 2nd ed., AMS
  (free author PDF, https://pages.uoregon.edu/dlevin/MARKOV/mcmt2e.pdf). Theorem 4.9 (Convergence
  Theorem): "Suppose that P is irreducible and aperiodic, with stationary distribution π. Then there
  exist constants α ∈ (0, 1) and C > 0 such that max_x ‖P^t(x, ·) − π‖_TV ≤ Cα^t." Applied to
  averaging (their §12.2): "By the Convergence Theorem (Theorem 4.9), P^t f(x) → E_π(f) for any x ∈ X,
  i.e., the function P^t f approaches a constant function." Here f is the vector of starting numbers
  and E_π(f) = Σ_y π(y) f(y).
- The weights π: for a weighted walk P(x, y) = c(x, y)/c(x) with c(x) = Σ_y c(x, y), "This Markov
  chain is reversible with respect to the probability π defined by π(x) := c(x)/c_G" (§9.1, Eq. 9.1);
  for simple random walk on a graph, π(y) = deg(y)/2|E|, "which is proportional to the degrees"
  (Example 1.12). Remark 1.11: loops "contribute to the degree of a vertex and are counted as options
  when a simple random walk chooses a direction."
- **So**: with self-loops, every cat ends at Σ_i (d_i + 1) x_i(0) / Σ_j (d_j + 1), the average of
  the starting numbers in which each cat counts in proportion to (friends + 1). If the friendship web
  has several separate pieces, each piece settles to its own value (Li et al., F4.4). It converges
  geometrically; how fast depends on the graph (the second-largest eigenvalue of P).
- My check, karate graph (78 edges), starting numbers drawn uniformly in 0–10: the gap between the
  highest and lowest cat was 5.08 after 1 round, 0.74 after 10, 0.18 after 20, 0.006 after 50 and
  3 × 10^{-5} after 100; the final value matched the degree-weighted average (5.019) and not the plain
  mean (5.284). The second-largest |eigenvalue| of P is 0.896.
- Confidence: high for the theorems (read); the combination is standard Markov-chain reasoning.
- Without self-loops, plain neighbor averaging (D^{-1}A) on a bipartite graph can oscillate forever
  instead of settling (that is Li et al.'s "no bipartite components" condition, F4.4). The karate
  graph has triangles, so it isn't bipartite, but the self-loop version is the safe one to show.

**F4.9 DeGroot 1974, the same averaging as a model of agreement.** DeGroot, M. H. (1974). Reaching a
Consensus. *Journal of the American Statistical Association* 69(345), 118–121. DOI
[10.1080/01621459.1974.10480137](https://doi.org/10.1080/01621459.1974.10480137) (Crossref: March 1974;
Crossref spells the author "Degroot"). Abstract (via OpenAlex's copy): "Consider a group of individuals
who must act together as a team or committee, and suppose that each individual in the group has his
own subjective probability distribution for the unknown value of some parameter. A model is presented
which describes how the group might reach agreement on a common subjective probability distribution
for the parameter by pooling their individual opinions. The process leading to the consensus is
explicitly described and the common distribution that is reached is explicitly determined. The model
can also be applied to problems of reaching a consensus when the opinion of each member of the group
is represented simply as a point estimate of the parameter rather than as a probability distribution."
Confidence: high for the citation and abstract; **medium for the mechanism**, which I have from a
secondary source: each member's update is a weighted average of everyone's opinions with weights
p_ij summing to 1, the weights form a Markov transition matrix, and "a consensus is reached when there
exists a positive integer t such that every element in at least one column of the matrix P^t is
positive [DeGroot, 1974]" (Carvalho, A. & Larson, K., "A Consensual Linear Opinion Pool", IJCAI 2013,
arXiv 1204.5399). The body of DeGroot's paper was not read.

---

## 5. Sum, mean or max: what each can tell apart (Toy 10.2)

Xu, K., Hu, W., Leskovec, J. & Jegelka, S. (2019). How Powerful are Graph Neural Networks? *ICLR 2019.*
arXiv [1810.00826](https://arxiv.org/abs/1810.00826) (v3; header "Published as a conference paper at
ICLR 2019").

**F5.1 k rounds, k hops.** §1: "GNNs broadly follow a recursive neighborhood aggregation (or message
passing) scheme, where each node aggregates feature vectors of its neighbors to compute its new feature
vector (Xu et al., 2018; Gilmer et al., 2017). After k iterations of aggregation, a node is represented
by its transformed feature vector, which captures the structural information within the node's k-hop
neighborhood." Confidence: high.

**F5.2 The ranking (Figure 2).** Caption: "Ranking by expressive power for sum, mean and max aggregators
over a multiset. Left panel shows the input multiset, i.e., the network neighborhood to be aggregated.
The next three panels illustrate the aspects of the multiset a given aggregator is able to capture: sum
captures the full multiset, mean captures the proportion/distribution of elements of a given type, and
the max aggregator ignores multiplicities (reduces the multiset to a simple set)." Panel labels: "sum -
multiset", "mean - distribution", "max - set". Confidence: high.

**F5.3 The simplest example (Figure 3a).** "In Figure 3a, every node has the same feature a and f(a) is
the same across all nodes (for any function f). When performing neighborhood aggregation, the mean or
maximum over f(a) remains f(a) and, by induction, we always obtain the same node representation
everywhere. Thus, in this case mean and max-pooling aggregators fail to capture any structural
information. In contrast, the sum aggregator distinguishes the structures because 2 · f(a) and
3 · f(a) give different values." Panels: "(a) Mean and Max both fail (b) Max fails (c) Mean and Max
both fail". Confidence: high.

**F5.4 Mean learns proportions, and when that's enough.** §5.3: "consider the example X1 = (S, m) and
X2 = (S, k · m), where X1 and X2 have the same set of distinct elements, but X2 contains k copies of
each element of X1. Any mean aggregator maps X1 and X2 to the same embedding". "The mean aggregator may
perform well if, for the task, the statistical and distributional information in the graph is more
important than the exact structure. Moreover, when node features are diverse and rarely repeat, the
mean aggregator is as powerful as the sum aggregator. This may explain why, despite the limitations
identified in Section 5.2, GNNs with mean aggregators are effective for node classification tasks,
such as classifying article subjects and community detection". §5.2 also: "If node degrees instead of
a constant value is used as node input features, in principle, mean can recover sum, but max-pooling
cannot." Confidence: high.

**F5.5 Max learns the set.** §5.4: "max-pooling considers multiple nodes with the same feature as only
one node (i.e., treats a multiset as a set)"; it "may be suitable for tasks where it is important to
identify representative elements or the "skeleton"". Corollary 9: max "captures the underlying set of
a multiset". Confidence: high.

**F5.6 Their answer: sum, with the node's own value counted separately.** Corollary 6 and the GIN
update use h(c, X) = (1 + ε) · f(c) + Σ_{x∈X} f(x), where c is the node and X its neighbors' multiset;
"sum aggregators can represent injective, in fact, universal functions over multisets" (Lemma 5's
lead-in). They describe GCN's update as "h_v^(k) = ReLU(W · MEAN{h_u^(k-1), ∀u ∈ N(v) ∪ {v}})".
Confidence: high.

**F5.7 The trade-off, in the GraphSAGE author's own textbook.** Hamilton 2020, §5.2.1: "The most basic
neighborhood aggregation operation (Equation 5.8) simply takes the sum of the neighbor embeddings. One
issue with this approach is that it can be unstable and highly sensitive to node degrees." "One
solution to this problem is to simply normalize the aggregation operation based upon the degrees of
the nodes involved. The simplest approach is to just take an average rather than sum ... but
researchers have also found success with other normalization factors, such as the following symmetric
normalization employed by Kipf and Welling [2016a]: m_N(u) = Σ_{v∈N(u)} h_v / √(|N(u)||N(v)|)." Its
rationale: "in a citation graph ... information from very high-degree nodes (i.e., papers that are
cited many times) may not be very useful for inferring community membership". And "To normalize or not
to normalize?": "normalization can also lead to a loss of information. For example, after
normalization, it can be hard (or even impossible) to use the learned embeddings to distinguish
between nodes of different degrees ... a basic GNN using the normalized aggregation operator in
Equation (5.14) is provably less powerful than the basic sum aggregator in Equation (5.8)". §5.1.4: "In
the case of the basic GNN, adding self-loops is equivalent to sharing parameters between the W_self
and W_neigh matrices", and self-loops "severely limit[] the expressivity of the GNN, as the information
coming from the node's neighbours cannot be differentiated from the information from the node itself."
Confidence: high.

---

## 6. Message passing, and the early "graph neural network" papers (history drawer)

**F6.1 Gilmer et al. 2017 named "Message Passing Neural Networks".** Gilmer, J., Schoenholz, S. S.,
Riley, P. F., Vinyals, O. & Dahl, G. E. (2017). Neural Message Passing for Quantum Chemistry.
*Proceedings of the 34th International Conference on Machine Learning*, PMLR 70:1263–1272.
https://proceedings.mlr.press/v70/gilmer17a.html (PMLR metadata: pp. 1263–1272, 17 July 2017); arXiv
[1704.01212](https://arxiv.org/abs/1704.01212). Abstract: "In this paper, we reformulate existing
models into a single common framework we call Message Passing Neural Networks (MPNNs) and explore
additional novel variations within this framework." §2: "There are at least eight notable examples of
models from the literature that we can describe using our Message Passing Neural Networks (MPNN)
framework." "The forward pass has two phases, a message passing phase and a readout phase. The message
passing phase runs for T time steps and is defined in terms of message functions M_t and vertex update
functions U_t. During the message passing phase, hidden states h_v^t at each node in the graph are
updated based on messages m_v^{t+1} according to m_v^{t+1} = Σ_{w∈N(v)} M_t(h_v^t, h_w^t, e_vw) (1),
h_v^{t+1} = U_t(h_v^t, m_v^{t+1}) (2)". "The readout phase computes a feature vector for the whole
graph using some readout function R according to ŷ = R({h_v^T | v ∈ G}) (3)." "The message functions
M_t, vertex update functions U_t, and readout function R are all learned differentiable functions."
Kipf & Welling as an MPNN: "M_t(h_v^t, h_w^t) = c_vw h_w^t where c_vw = (deg(v)deg(w))^{-1/2} A_vw.
The vertex update function is U_v^t(h_v^t, m_v^{t+1}) = ReLU(W^t m_v^{t+1})." Confidence: high.
- History wording: Gilmer et al. **named and unified** an existing family ("reformulate existing
  models"); they did not invent message passing on graphs.

**F6.2 Scarselli et al. 2009, the full GNN model, iterated to a fixed point.** Scarselli, F., Gori, M.,
Tsoi, A. C., Hagenbuchner, M. & Monfardini, G. (2009). The Graph Neural Network Model. *IEEE
Transactions on Neural Networks* 20(1), 61–80. DOI
[10.1109/TNN.2008.2005605](https://doi.org/10.1109/TNN.2008.2005605) (Crossref: January 2009; the
article's note: "First published December 09, 2008; current version published January 05, 2009").
Abstract: "In this paper, we propose a new neural network model, called graph neural network (GNN)
model, that extends existing neural network methods for processing the data represented in graph
domains." Introduction: "We will call this novel neural network model a graph neural network (GNN). It
will be shown that the GNN is an extension of both recursive neural networks and random walk models
and that it retains their characteristics." "GNNs are based on an information diffusion mechanism. A
graph is processed by a set of units, each one corresponding to a node of the graph, which are linked
according to the graph connectivity. The units update their states and exchange information until
they reach a stable equilibrium." §II: "According to Banach's theorem [53], (2) has a unique solution
provided that F_w is a contraction map with respect to the state"; the iteration "converges
exponentially fast to the solution of (2) for any initial value"; "(4) implements the Jacobi iterative
method for solving nonlinear equations". And: "the encoding network is only apparently similar to a
static feedforward network, because the number of the layers is dynamically determined and the
weights are partially shared according to input graph topology." Confidence: high.
- **The difference from today's GNNs**: Scarselli's nodes keep exchanging information until the states
  stop changing (a fixed point, guaranteed by a contraction), with one shared transition function;
  GCN, GraphSAGE and most modern GNNs run a fixed, small number of rounds (layers), each usually with
  its own weights. Oono & Suzuki make the same contrast: Scarselli et al.'s nodes learn
  "representations by iterating message passing between nodes until convergence ... as long as it is
  a contraction map" (F4.5 paper, §2).

**F6.3 Gori, Monfardini & Scarselli 2005, the name in a conference paper.** Gori, M., Monfardini, G. &
Scarselli, F. (2005). A new model for learning in graph domains. *Proceedings of the 2005 IEEE
International Joint Conference on Neural Networks* (Montréal), vol. 2, pp. 729–734. DOI
[10.1109/IJCNN.2005.1555942](https://doi.org/10.1109/IJCNN.2005.1555942) (Crossref). Abstract (via
OpenAlex's copy): "In several applications the information is naturally represented by graphs.
Traditional approaches cope with graphical data structures using a preprocessing phase which
transforms the graphs into a set of flat vectors. However, in this way, important topological
information may be lost and the achieved results may heavily depend on the preprocessing stage. This
paper presents a new neural model, called graph neural network (GNN), capable of directly processing
graphs. GNNs extends recursive neural networks and can be applied on most of the practically useful
kinds of graphs, including directed, undirected, labelled and cyclic graphs." Confidence: high for the
citation; medium for the abstract (OpenAlex copy, not the IEEE page, which refused automated access);
body not read. I did not search for uses of "graph neural network" before 2005.
- Lineage they themselves cite: recursive neural networks for structured data (Scarselli 2009 cites
  Frasconi, Gori & Sperduti 1998 and others). Rusch et al.'s survey opens its GNN citation list with
  Sperduti 1994, Goller & Küchler 1996, Sperduti & Starita 1997, Frasconi et al. 1998, Gori et al. 2005
  and Scarselli et al. 2008. History verbs the sources support: Gori et al. "presents a new neural
  model, called graph neural network"; Scarselli et al. "propose a new neural network model" that
  "extends existing neural network methods". Not "invented GNNs".

**F6.4 Message passing is not attention.** Graph attention is one kind of message passing, in which the
weights on neighbors are computed rather than fixed. Veličković, P. et al. (2018). Graph Attention
Networks. *ICLR 2018.* arXiv [1710.10903](https://arxiv.org/abs/1710.10903). Abstract: "By stacking
layers in which nodes are able to attend over their neighborhoods' features, we enable (implicitly)
specifying different weights to different nodes in a neighborhood". In GCN the neighbor weights are
fixed by degrees (F6.1's c_vw = (deg(v)deg(w))^{-1/2}); in mean-GraphSAGE they are 1/|N(v)|. Aggarwal
treats graph attention separately, in §12.2.8 (p. 458). Confidence: high.

---

## 7. Zachary's karate club (Toy 10.2 data, history drawer)

**F7.1 The citation and abstract.** Zachary, W. W. (1977). An Information Flow Model for Conflict and
Fission in Small Groups. *Journal of Anthropological Research* 33(4), 452–473. DOI
[10.1086/jar.33.4.3629752](https://doi.org/10.1086/jar.33.4.3629752) (Crossref: December 1977; issue
labeled Winter 1977); JSTOR 3629752. Abstract (Semantic Scholar and OpenAlex agree): "Data from a
voluntary association are used to construct a new formal model for a traditional anthropological
problem, fission in small groups. The process leading to fission is viewed as an unequal flow of
sentiments and information across the ties in a social network. This flow is unequal because it is
uniquely constrained by the contextual range and sensitivity of each relationship in the network. The
subsequent differential sharing of sentiments leads to the formation of subgroups with more internal
stability than the group as a whole, and results in fission. The Ford-Fulkerson labeling algorithm
allows an accurate prediction of membership in the subgroups and of the locus of the fission to be
made from measurements of the potential for information flow across each edge in the network."
Confidence: high for citation and abstract; **the paper's body was not read** (see Reading notes).
Ignore the arXiv number 1707.03587 attached to this record in Semantic Scholar and Wikipedia (it is an
unrelated 2017 paper by Avrachenkov, Kondratev & Mazalov).

**F7.2 The study, from secondary sources.** The R package *ergm.count* documentation for its `zach`
dataset (https://search.r-project.org/CRAN/refmans/ergm.count/html/zach.html): "Zachary (1977) reported
observations of social relations in a university karate club, with membership that varied between 50
and 100, of whom 34 individuals: 32 ordinary club members and officers, the club president ("John
A."), and the part-time instructor ("Mr. Hi"); consistently interacted outside of the club. Over the
course of the study, the club divided into two factions, and, ultimately, split into two clubs, one led
by Hi and the other by John and the original club's officers. The split was driven by a disagreement
over whether Hi could unilaterally change the level of compensation for his services." The UCI Network
Data Repository page (https://networkdata.ics.uci.edu/netdata/html/zacharyKarate.html): "The karate club
was observed by W.W. Zachary for a period of three years, from 1970 to 1972"; "Although club membership
was near 60 at the time of observation, none of the 26 members not represented interacted with other
club members outside the context of meetings and classes"; "At the beginning of the study there was an
incipient conflict between the club president and karate instructor over the price of karate
lessons"; "The factions were merely ideological groupings, however, and were never organiztionally
[sic] crystallized." An edge means "the two individuals consistently were observed to interact outside
the normal activities of the club (karate classes and club meetings)". Confidence: medium (secondary,
two sources consistent; the membership figure differs between "50 and 100" and "near 60").
- Girvan & Newman's 2002 paper says Zachary "observed 34 members of a karate club over a period of two
  years" (arXiv cond-mat/0112110); the other sources say three years, 1970–1972. Use "1970 to 1972".

**F7.3 The names.** "Mr. Hi" (the part-time instructor, member 1) and "John A." (the club president,
member 34) are Zachary's pseudonyms, per *ergm.count* (which labels the vertices "Mr. Hi (1)" and
"John A. (34)") and Wikipedia ("pseudonyms"). The other 32 members appear only as numbers. Laan, Marx &
Mokken (2015, arXiv 1510.08662) note that node 9 is "the only node mentioned explicitly by Zachary in
his paper, apart from Mr. Hi (1) and John A. (34)". Confidence: medium (secondary; not checked against
the paper's own spelling). For the page: refer to them as Zachary did, "Mr. Hi" and "John A.", and to
the rest as "member 9", etc.; they were real club members, and nothing on the page should invent
personalities for them.

**F7.4 Edges: 78, with a known 77.** Netzschleuder (Peixoto's network catalog,
https://networks.skewed.de/net/karate): "There are two versions of the network, due to an
inconsistency in the adjacency matrix published by Zachary, which is not symmetric for the pair of
members 23 and 34: 77 has 77 edges and omits the edge between them, while 78 has 78 edges and includes
it. The 78-edge version is the one most commonly used." The same catalog gives the 78-edge graph mean
degree 4.59 and (pseudo-)diameter 5. Confidence: medium-high (secondary description of the primary;
borne out by the machine-readable copies, F7.9).
- In the literature: Li, Han & Wu use "34 vertices of two classes and 78 edges" (F4.3); Kipf & Welling
  state "154 (undirected and unweighted) edges" (F2.6).
- My check: the 78-edge graph is connected, diameter 5, radius 3; member 34 has 17 friends, member 1
  has 16, member 33 has 12; member 12 has one friend (member 1). In the 77-edge version member 23 has
  one friend (33). Every member is within 3 hops of member 1, and within 4 hops of member 34.

**F7.5 The full 78-edge list, 1-based (Zachary's numbering).** Primary citable copy: the NetworkX
`karate_club_graph` source,
https://github.com/networkx/networkx/blob/436973632bf1311e348510dda41d944f18db7b32/networkx/generators/social.py
(its matrix is 0-based; I added 1). An edge is any nonzero entry in either triangle (the matrix's
entry for row 23, column 34 is 0 and for row 34, column 23 is 3; NetworkX adds the edge).

```
 1: 1-2 1-3 1-4 1-5 1-6 1-7 1-8 1-9 1-11 1-12 1-13 1-14 1-18 1-20 1-22 1-32
 2: 2-3 2-4 2-8 2-14 2-18 2-20 2-22 2-31
 3: 3-4 3-8 3-9 3-10 3-14 3-28 3-29 3-33
 4: 4-8 4-13 4-14
 5: 5-7 5-11
 6: 6-7 6-11 6-17
 7: 7-17
 9: 9-31 9-33 9-34
10: 10-34
14: 14-34
15: 15-33 15-34
16: 16-33 16-34
19: 19-33 19-34
20: 20-34
21: 21-33 21-34
23: 23-33 23-34
24: 24-26 24-28 24-30 24-33 24-34
25: 25-26 25-28 25-32
26: 26-32
27: 27-30 27-34
28: 28-34
29: 29-32 29-34
30: 30-33 30-34
31: 31-33 31-34
32: 32-33 32-34
33: 33-34
```

Degrees (member:friends): 1:16 2:9 3:10 4:6 5:3 6:4 7:4 8:4 9:5 10:2 11:3 12:1 13:2 14:5 15:2 16:2 17:2
18:2 19:2 20:3 21:2 22:2 23:2 24:5 25:3 26:3 27:2 28:4 29:3 30:4 31:4 32:6 33:12 34:17 (sum 156 =
2 × 78). Drop 23-34 for the 77-edge version.

**Cross-check: identical edge sets in four independent copies**, compared programmatically: (1) NetworkX
(above); (2) Mark Newman's `karate.gml`, https://websites.umich.edu/~mejn/netdata/karate.zip (the old
www-personal.umich.edu address redirects there; 34 nodes, 78 edges; "as described by Wayne Zachary in
1977"); (3) igraph's built-in "Zachary" graph,
https://github.com/igraph/igraph/blob/c6da0a44396fa9b8204e3ea2f45f685330e23500/src/constructors/famous.c
(header "34, 78"); (4) *ergm.count*'s `zach` network (CRAN package ergm.count 4.1.3, data from the
UCINET copy of Zachary's matrices; 78 edges). Netzschleuder's `karate/78` (from Aaron Clauset's data)
and Wikipedia's printed list also match. **No differences.** Confidence: high for the data as
distributed; I could not compare against Zachary's printed matrix.

**F7.6 The two-group label for each member ("club after the split").** NetworkX docstring: "Each node
in the returned graph has a node attribute 'club' that indicates the name of the club to which the
member represented by that node belongs, either 'Mr. Hi' or 'Officer'." "The dataset is derived from
the 'Club After Split From Data' column of Table 3 in [1]_. This was in turn derived from the 'Club
After Fission' column of Table 1 in the same paper."

| Label | Members (1-based) | Count |
|---|---|---|
| "Mr. Hi" | 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 17, 18, 20, 22 | 17 |
| "Officer" | 10, 15, 16, 19, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34 | 17 |

*ergm.count*'s `club` attribute ("Mr. Hi's" / "Officers'") and Netzschleuder's `groups` (from Clauset)
give exactly the same split. Confidence: high that the three copies agree; medium for the table and
column names in Zachary's paper (NetworkX's description, not checked against the paper).

**F7.7 Faction is not the same as club.** *ergm.count* records both: `faction` ("faction alignment of the
actor as recorded by Zachary", coded strong/weak for each side, or none) and `club` ("the club in which
the actor ended up"). From its data file:

| Faction (as recorded) | Club after the split | Members |
|---|---|---|
| Mr. Hi, strong | Mr. Hi's | 1, 2, 3, 4, 5, 6, 7, 8, 11, 12 |
| Mr. Hi, weak | Mr. Hi's | 13, 14, 18, 20, 22 |
| none | Mr. Hi's | 17 |
| none | Officers' | 10, 19 |
| John, weak | Officers' | 16, 24, 25 |
| **John, weak** | **Mr. Hi's** | **9** |
| John, strong | Officers' | 15, 21, 23, 26, 27, 28, 29, 30, 31, 32, 33, 34 |

Member 9 is the only one whose faction and eventual club point to opposite sides. Laan, Marx & Mokken
(2015), "Close Communities in Social Networks: Boroughs and 2-Clubs", arXiv 1510.08662: "Node 9 was
problematic in the sense that he was classed as a (mild) supporter of the side of 34 (John A.), but in
the end showed up as a member of the opposing faction of Mr. Hi after the split." Confidence: medium
(machine-readable copy of Zachary's coding plus a consistent secondary source; not checked against the
paper).

**F7.8 What Zachary's model predicted, and the one member it got wrong.** Zachary ran a max-flow /
min-cut (Ford–Fulkerson labeling) computation between Mr. Hi and John A., using "measurements of the
potential for information flow across each edge" (abstract, F7.1); Laan, Marx & Mokken: "Zachary
analyzed a valued network, where edges denoted the observed number of 8 types of mutual interaction
outside karate lessons." Wikipedia: "Zachary used the maximum flow – minimum cut Ford–Fulkerson algorithm from
"source" Mr. Hi to "sink" John A: the cut closest to Mr. Hi that cuts saturated edges divides the network
into the two factions. Zachary correctly predicted each member's decision except member #9, who went
with Mr. Hi instead of John A." Confidence: medium (secondary; consistent with F7.7; Zachary's own
wording not read).
- **Not to be confused with node 3**: Girvan & Newman's divisive algorithm (PNAS 99:7821–7826, 2002;
  arXiv cond-mat/0112110) split the 78-edge network "in agreement with the actual factions observed by
  Zachary, with the exception that node 3 is misclassified." Confidence: high (arXiv text read).

**F7.9 The weighted version.** Zachary's weighted matrix counts the social contexts in which two members
interacted; *ergm.count*: "The 8 contexts recorded were academic classes at the university; Hi's
private karate studio in his night classes; Hi's private karate studio where he taught on weekends;
student-teaching at Hi's studio; the university rathskeller (bar) located near the karate club; a bar
located near the university campus; open karate tournaments in the area; and intercollegiate karate
tournaments. The highest number of contexts of interaction for a pair of individuals that was observed
was 7." Confidence: medium (secondary).
- My check: the NetworkX copy of the weighted matrix is not symmetric at seven pairs (upper / lower
  entry): 1–13 (2/1), 3–33 (3/2), 9–33 (4/3), 9–34 (3/4), 23–34 (0/3), 24–30 (2/3), 30–33 (3/4). Both
  NetworkX and *ergm.count* end up using the lower-triangle value. Whether all seven asymmetries are in
  Zachary's printed matrix or some came in during transcription, I couldn't check. If the toy uses
  weights, say which copy and which triangle.

---

## 8. Other history-drawer candidates

**F8.1 The Zachary Karate Club Club.** The prize blog, "Network Scientists with Karate Trophies"
(https://networkkarate.tumblr.com/): "The first scientist at any conference on networks who uses
Zachary's karate club as an example may be inducted into the Zachary Karate Club Club, and awarded a
prize, by the current prize holder." Its first post: "Cris Moore (left) is the inaugural recipient of
the Zachary Karate Club Club prize, awarded on behalf of the community by Aric Hagberg (right). (9 May
2013)". Later posts record the trophy passing at NetSci, CompleNet and other meetings (e.g., "Megha Padi
is the 13th recipient", awarded by Aaron Clauset, CompleNet, Boston, March 2018). Wikipedia lists 25
recipients through June 2026 and places the first award at a 2013 Santa Fe Institute conference.
Confidence: medium for the rule, the first recipient and the date (the club's own blog); **who founded
it is not stated there** (Low list).

**F8.2 Breadth-first search, the "rings of friends" algorithm.** Lee, C. Y. (1961). An Algorithm for
Path Connections and Its Applications. *IRE Transactions on Electronic Computers* EC-10(3), 346–365.
DOI [10.1109/TEC.1961.5219222](https://doi.org/10.1109/TEC.1961.5219222) (Crossref; September 1961).
Moore, E. F. (1959). The shortest path through a maze. *Proceedings of an International Symposium on
the Theory of Switching*, Harvard University Press, pp. 285–292 (citation as Wikipedia gives it, "As
cited by Cormen, Leiserson, Rivest, and Stein"; not seen). Confidence: high for Lee's citation (body
not read); medium-low for Moore (secondary citation only). Zuse's 1945 Plankalkül claim: Low list.

---

## 9. For the pages: safe sentences

- "Each round, every cat mixes its number with its friends' numbers. After k rounds, a cat has heard
  only from cats at most k friendships away." (F5.1, F2.4, F3.1)
- "Average long enough on a connected web of friends and every cat ends up with the same number: an
  average of the starting numbers in which cats with more friends count a little more." (F4.8)
- "Friend groups that aren't connected at all keep their own separate values." (F4.4, F4.8)
- "Researchers call this washing-out over-smoothing. In 2018 Qimai Li, Zhichao Han and Xiao-Ming Wu
  showed that the graph convolution inside a GCN is a kind of smoothing, and that repeating the
  smoothing on its own pulls everyone in a connected group to the same value." (F4.1, F4.4)
- "Real networks put learned weights and a nonlinearity between rounds, so how fast they over-smooth
  depends on those weights. Kenta Oono and Taiji Suzuki proved in 2020 that when the weights are small
  enough, a deep GCN's outputs keep almost nothing but each node's number of friends and which
  connected group it's in." (F4.5)
- "Kipf and Welling found their GCN worked best with two or three layers on the citation networks they
  tested." (F2.8)
- "Adding up friends' numbers lets popular cats' totals balloon. Averaging keeps everyone on the same
  scale. Kipf and Welling's version divides each friendship by the square root of both cats' friend
  counts, so a very popular cat's voice is turned down a little." (F2.3, F5.7, F2.1)
- "Sums aren't simply worse: a sum can tell 'two friends who say 5' from 'three friends who say 5'; an
  average can't." (F5.3, F5.4)
- "A GCN gives a cat's own number and its friends' numbers the same weight. GraphSAGE keeps them apart
  (one weight for the cat, one for its friends) by sticking the two side by side before multiplying."
  (F2.5, F3.2, F3.4)
- "GraphSAGE can average, pool or run an LSTM over the neighbors; its authors tried all three, and
  they sampled a fixed number of friends per cat: 25 at the first step and 10 at the second." (F3.3,
  F3.5)
- "Wayne Zachary watched a university karate club from 1970 to 1972. A dispute between its instructor,
  whom he called 'Mr. Hi', and its president, 'John A.', split the club in two. His map of friendships
  among 34 members, 78 links in the standard version, became a classic test for network methods."
  (F7.1–F7.5)
- "Working from the ties between members alone, Zachary's flow model put every member but one on the
  side they joined; member 9 went with Mr. Hi." (F7.8, medium; keep the hedge "according to later
  accounts" if the page is strict. His model weighted each tie by how many settings the pair shared,
  F7.9, so don't say "only the friendships")
- "In 2017 Thomas Kipf and Max Welling showed that even an untrained three-layer GCN with random
  weights lays out the karate club's members in a way that resembles its communities. Trained with
  one labeled member in each of four communities found by a clustering method, it learned to separate
  them." (F2.6, F2.7)
- "Marco Gori, Gabriele Monfardini and Franco Scarselli presented a 'graph neural network' in 2005,
  and Scarselli and colleagues set out the full model in 2009. Its nodes kept passing messages until
  nothing changed; today's networks run a fixed number of rounds instead." (F6.2, F6.3)
- "In 2017 Justin Gilmer and colleagues gathered many of these models under one name: message passing
  neural networks." (F6.1)
- "In 1974 the statistician Morris DeGroot described a committee reaching agreement by pooling its
  members' opinions, round after round; it's the same averaging." (F4.9; "round after round" rests on
  the medium-confidence mechanism)

---

## Commonly misstated (the copy avoids these)

1. **"Kipf & Welling classified the karate club's two factions."** They used four communities from
   modularity-based clustering, one labeled node per community (four in all), one shown run, no
   reported accuracy, and stated "154" edges (F2.6, F2.7). The untrained-embedding figure uses random
   weights and three layers, not the two-layer model of their main experiments.
2. **"GCNs can't go deep" / "over-smoothing always happens."** Li et al.'s theorem covers the bare
   smoothing operator, with no weights or nonlinearity (F4.4). Oono & Suzuki's extension to ReLU
   networks needs the weights' singular values to be small enough; on real citation graphs the
   condition holds only in a sliver, and trained GCNs moved out of it (F4.5). Kipf & Welling saw
   training get "difficult" past seven layers without residual connections and blamed growing context
   and overfitting, not over-smoothing by name (F2.8). Rusch et al.: over-smoothing is one of several
   limits, and fixing it is "necessary but not sufficient" (F4.6). Say "tends to", "can", "with many
   layers".
3. **"Over-smoothing kicks in at depth 2 (or 3)."** No general number exists. Li et al.'s karate
   pictures mixed at three to five layers on one tiny, untrained example (F4.3); Rusch et al.'s
   measures reached zero by 64 layers on random features (F4.6). The speed depends on the graph and
   the weights.
4. **"Over-smoothing makes every node identical."** In the limit, connected components keep separate
   values, and symmetric normalization leaves values proportional to √degree, not equal (F4.4); Oono &
   Suzuki's limit keeps degree and component information (F4.5).
5. **"GraphSAGE is the mean aggregator."** It offered mean, LSTM and pooling aggregators plus a GCN-like
   variant, and the LSTM and pooling ones did best in its experiments (F3.3).
6. **"GraphSAGE = GCN with sampling."** Its default concatenates self and neighborhood (two weights) and
   normalizes each embedding to unit length; only its "GraphSAGE-GCN" variant averages self with
   neighbors (F3.1, F3.4).
7. **"Normalization is always better" / "sums are wrong."** Sums distinguish neighborhoods that means
   and max can't (F5.3); Hamilton: normalized aggregation is "provably less powerful" than sum, and
   whether to normalize is "an application-specific question" (F5.7).
8. **"The renormalization trick was invented to stop features from changing scale."** In the paper
   it's about eigenvalues in [0, 2] and exploding/vanishing gradients; the scale wording is the blog's
   (F2.2, F2.3).
9. **Zachary's numbers.** "77 edges" without saying why; "the model got member 3 wrong" (that's Girvan
   & Newman's node 3); "Zachary watched for two years" (Girvan & Newman's wording; others say 1970 to
   1972); "Mr. Hi was his name" (a pseudonym) (F7.2–F7.4, F7.8).
10. **"Faction = club."** Zachary recorded both; member 9 leaned to John A.'s side and joined Mr. Hi's
    club; three members had no faction (F7.7). NetworkX's `club` is the club joined after the split.
11. **"Scarselli et al. (or Gori et al.) invented GNNs" / "Gilmer invented message passing."** The
    sources say "presents a new neural model, called graph neural network", "propose a new neural
    network model ... that extends existing neural network methods", and "reformulate existing models
    into a single common framework" (F6.1–F6.3). Earlier recursive networks for structured data are
    their acknowledged lineage.
12. **"Message passing = attention."** Attention (GAT) is one way to set neighbor weights inside message
    passing; GCN's weights are fixed by degrees, mean-GraphSAGE's by 1/|N(v)| (F6.4).
13. **"k layers means a node sees everything within k hops equally."** It means it can only be
    influenced by nodes within k hops; how much each one counts depends on the normalization and the
    paths (F2.4, F5.1).
14. **Citation slips in circulation.** Scarselli et al. as "IEEE TNNLS ... 2008" (it's IEEE Trans.
    Neural Networks, Jan 2009); Gilmer et al. as "pp. 1273–1272" (1263–1272); Zachary 1977 with arXiv
    1707.03587 (a different paper); GraphSAGE's "does concatenate" typo (F1.3, F6.1, F6.2, F7.1, F3.4).

---

## What I couldn't check

- **Aggarwal's chapter 10 body** (paywalled): whether it discusses over-smoothing and where (it cites Li,
  Han & Wu 2018 and DeepGCNs), whether §10.3.2 gives the symmetric normalization, his notation for the
  neighborhood function and GraphSAGE's concatenation. Contents, index, reference lists and pp. 361–362
  only (F1.1–F1.3).
- **Zachary 1977's text**: Tables 1 and 3, the printed matrices, his own account of member 9, his
  spelling of the pseudonyms, and whether all seven weight asymmetries are in the printed matrix.
  JSTOR and the publisher refuse automated access; the open copy I found errored (F7.1–F7.9).
- **DeGroot 1974's body**: the convergence condition and the form of the limit are from a secondary
  source (F4.9).
- **Gori et al. 2005's body and IEEE abstract page** (OpenAlex's abstract used, F6.3).
- **OpenReview records** for Kipf & Welling 2017, Xu et al. 2019 and Oono & Suzuki 2020 (challenge
  page); venues come from the papers' own "Published as a conference paper" headers.
- **Moore 1959**: not seen; citation via Wikipedia/CLRS (F8.2).
- **Which karate version Kipf & Welling used** (their "154 edges").
- **Whether Rusch et al. 2023 has a journal version** (v1 preprint read, F4.6).
- **Who first used the word "over-smoothing"** beyond Oono & Suzuki's attribution to Li et al. (F4.5).

## Low / unverified (not for the pages)

- That member 9 joined Mr. Hi's club because he was weeks away from a black-belt exam he could only
  take with Mr. Hi. This story circulates; I found no source I could read for it.
- That Aaron Clauset (or anyone in particular) founded the Zachary Karate Club Club; the club's blog
  doesn't say (F8.1).
- That Konrad Zuse described breadth-first search in 1945 in his Plankalkül thesis, published 1972
  (Wikipedia only).
- That Kipf & Welling's "154 edges" means the 77-edge version counted in both directions; it is only
  arithmetic (154 = 2 × 77).
- That the first edition of Aggarwal had any graph-network section beyond the §3.7-style embeddings
  (not checked; the preface says chapter 10 is "entirely new").
