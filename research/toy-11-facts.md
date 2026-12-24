# Toy 11 facts packet: reinforcement learning (bandits, Q-learning, policy gradients, reward problems)
*v1.1 · 24 Dec 2026: section 7 added for toy 11.3 (policy gradients).*

*v1.0 · 24 Dec 2026 · fact desk (Flame).* This file holds sources, not page copy. Every fact below was checked
against the source named, on 24 Dec 2026, unless its confidence line says otherwise.

Companion packets: `toy-01-facts.md` (book record) and `toy-5.3-facts.md` (F1.1 there describes how the Springer
front-matter PDF is fetched; the same cookie-jar download worked again today).

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part (abstract, record, an author's
own later retelling). **Low / unverified**: widely repeated, but I could not check it. Those are collected at the
end.

**Quote policy for this packet.** Quotes are exact but short (mostly under 15 words). Where a longer passage
matters, I give the page, a close paraphrase, and say whether wording someone recalled matches the source word
for word. Thorndike (1898, 1911) is public domain and is quoted at length. Sutton & Barto's 2020 PDF is under
CC BY-NC-ND 2.0 (stated on its copyright page). Several publishers (AMS, Project Euclid, Project MUSE,
ScienceDirect) served bot-check pages to automated requests; I did not try to get around those checks, so those
items are marked Medium or unverified below.

**Page numbers for Sutton & Barto.** Sutton, R. S., & Barto, A. G. (2018). *Reinforcement Learning: An
Introduction*, 2nd ed. MIT Press. Free PDF ("RLbook2020"): http://incompleteideas.net/book/RLbook2020.pdf. I give
the **printed page** first and the PDF page in brackets. In the 548-page file the offset is a constant 22 (PDF page
= printed page + 22); always cite the printed page. *(Corrected in v1.1: v1.0 gave offsets of 29 for Ch. 6 and 30
for Chs. 13–14, which put the bracketed PDF pages for those chapters 7–8 pages too high. The printed pages were right.)*

---

## 1. The companion textbook (Aggarwal, 2nd ed.), Chapter 11

**F1.1 Chapter 11 contents (2nd-ed numbering).** Aggarwal, C. C. (2023). *Neural Networks and Deep Learning: A
Textbook*, 2nd ed. Springer. doi:10.1007/978-3-031-29642-0. Titles and start pages copied from Springer's free
front-matter PDF (20 pages): https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 (downloaded with a
cookie jar; text extracted and read for the whole of Chapter 11).

Chapter 11, "Deep Reinforcement Learning", starts p. 389 (Chapter 12, "Advanced Topics in Deep Learning", starts
p. 435).

| Section | Title as printed | Starts p. |
|---|---|---|
| 11.1 | Introduction | 389 |
| **11.2** | **Stateless Algorithms: Multi-Armed Bandits** | **391** |
| **11.3** | **The Basic Framework of Reinforcement Learning** | **393** |
| 11.4 | Monte Carlo Sampling | 395 |
| 11.4.1 | Monte Carlo Sampling Algorithm | 395 |
| 11.4.2 | Monte Carlo Rollouts with Function Approximators | 396 |
| **11.5** | **Bootstrapping for Value Function Learning** | **398** |
| **11.5.1** | **Q-Learning** | **399** |
| 11.5.2 | Deep Learning Models as Function Approximators | 400 |
| 11.5.3 | Example: Neural Network Specifics for Video Game Setting | 403 |
| 11.5.4 | On-Policy versus Off-Policy Methods: SARSA | 404 |
| 11.5.5 | Modeling States versus State-Action Pairs | 405 |
| **11.6** | **Policy Gradient Methods** | **407** |
| 11.6.1 | Finite Difference Methods | 408 |
| **11.6.2** | **Likelihood Ratio Methods** | **409** |
| 11.6.3 | Actor-Critic Methods | 411 |
| 11.6.4 | Continuous Action Spaces | 413 |
| 11.7 | Monte Carlo Tree Search | 413 |
| 11.8 | Case Studies | 415 |
| 11.8.1 | AlphaGo and AlphaZero for Go and Chess | 415 |
| 11.8.2 | Self-Learning Robots | 420 |
| 11.8.2.1 | Deep Learning of Locomotion Skills | 420 |
| 11.8.2.2 | Deep Learning of Visuomotor Skills | 422 |
| 11.8.3 | Building Conversational Systems: Deep Learning for Chatbots | 423 |
| 11.8.4 | Self-Driving Cars | 425 |
| 11.8.5 | Neural Architecture Search with Reinforcement Learning | 428 |
| **11.9** | **Practical Challenges Associated with Safety** | **429** |
| 11.10 | Summary | 429 |
| 11.11 | Bibliographic Notes and Software Resources | 430 |
| 11.12 | Exercises | 432 |

- Confidence: high (titles and pages). Chapter bodies are paywalled; I did not read what the sections say.

**F1.2 The toys' current citations, checked against F1.1.**
- **Bandits, §11.2: confirmed** (pp. 391–392). In the 2nd-ed. contents §11.2 has **no numbered subsections**.
  The 1st edition (2018, doi:10.1007/978-3-319-94463-0; Springer front matter read the same way) had §9.2 with
  9.2.1 "Naïve Algorithm", 9.2.2 "ε-Greedy Algorithm" and 9.2.3 "Upper Bounding Methods" (all p. 376). So naive,
  ε-greedy and upper-bounding very probably still sit inside §11.2 as unnumbered headings, but I could not see
  the 2nd-ed. body. Cite plain "§11.2", not "§11.2.x".
- **Basic RL framework: §11.3** (p. 393). The 1st edition's subsections (challenges, tic-tac-toe, straw-man
  algorithm) are gone from the 2nd-ed. contents.
- **Q-learning maze, "§11.3–11.5": acceptable as a range, but imprecise.** §11.4 is Monte Carlo sampling. The
  Q-learning subsection is **§11.5.1 (p. 399)**; bootstrapping is §11.5 (p. 398); SARSA is §11.5.4 (p. 404).
  Suggested cite: "§11.3 and §11.5 (Q-learning, §11.5.1)".
- **Policy gradients, §11.6: confirmed** (p. 407). The likelihood-ratio method (the REINFORCE family) is
  **§11.6.2 (p. 409)**. The contents never print the word "REINFORCE"; whether the body does is unchecked.
- **Safety/reward problems, "§11.10": WRONG. Safety is §11.9, "Practical Challenges Associated with Safety",
  p. 429.** §11.10 is the Summary. Both start on p. 429, so §11.9 is less than a page long.
- Optional cross-link: §11.7 "Monte Carlo Tree Search" (p. 413) is where bandit ideas come back (the chapter's
  reference list includes Kocsis & Szepesvári 2006, "Bandit based monte-carlo planning").
- Confidence: high.

**F1.3 The chapter's own framing and what it cites.** Springer chapter page
https://link.springer.com/chapter/10.1007/978-3-031-29642-0_11 (abstract and the 77-entry reference list are
public).
- Abstract, last sentence: "learning in intelligent beings is by reward-guided trial and error."
- The reference list includes Watkins 1989 (thesis), Watkins & Dayan 1992, Williams 1992, Sutton & Barto 1998
  (1st ed.), Mnih et al. 2013 and 2015, Rummery & Niranjan 1994 (SARSA), Samuel 1959, Tesauro 1992/1995, Amodei
  et al. 2016 ("Concrete problems in AI safety") and Saunders et al. 2017 ("Trial without Error").
- It does **not** list Thompson 1933, Robbins 1952, Lai & Robbins 1985, Auer et al. 2002, Thorndike, Krakovna,
  Ng et al. 1999, Goodhart, or Gittins. Those are the toys' own sources, not the book's; the page should not imply
  the book discusses them.
- Confidence: high for the abstract and list; that Amodei is cited in §11.9 specifically is likely but unchecked.

---

## 2. Multi-armed bandits

**F2.1 Thompson (1933), the earlier allocation paper.** Thompson, W. R. (1933). On the likelihood that one
unknown probability exceeds another in view of the evidence of two samples. *Biometrika* 25(3/4), 285–294.
doi:10.1093/biomet/25.3-4.285 (Crossref confirms volume, issue, pages, December 1933).
- What I read: the full 10-page JSTOR scan (mirrored at https://gwern.net/doc/statistics/decision/1933-thompson.pdf),
  first page rendered and read closely.
- Byline: "WILLIAM R. THOMPSON. From the Department of Pathology, Yale University."
- The problem: two treatments; give a fraction f(P) of patients the first treatment, where P is the current
  probability that it is better, instead of deciding once and for all. He says the interest grew out of
  "problems of research planning". The payoff he names: "a considerable saving of individuals otherwise
  sacrificed to the inferior treatment" (p. 285).
- The word "bandit" does not occur in the scan's text (0 hits; OCR is rough, so "as far as I could search").
- How a toy may say it: "In 1933 William R. Thompson, a Yale pathologist, asked how to split patients between two
  treatments while still learning which one works better." Thompson sampling is named after this paper
  (Sutton & Barto p. 43; Lattimore & Szepesvári §4.9).
- Confidence: high.

**F2.2 Robbins (1952).** Robbins, H. (1952). Some aspects of the sequential design of experiments. *Bulletin of
the AMS* 58(5), 527–535. doi:10.1090/S0002-9904-1952-09620-8 (Crossref confirms).
- What I read: **not the paper.** ams.org, community.ams.org, pubs.ams.org and Project Euclid all served
  bot-verification pages. Secondary sources only:
  - Sutton & Barto p. 44 [PDF 66]: in statistics, bandit problems come under "sequential design of experiments,"
    introduced by Thompson (1933, 1934) and Robbins (1952).
  - Lattimore, T., & Szepesvári, C. (2020). *Bandit Algorithms*. Cambridge University Press; free online edition
    https://tor-lattimore.com/downloads/book/book.pdf, §4.9: Robbins "formally restated" the problem two decades
    after Thompson, and "Robbins introduced the notion of regret and minimax regret in his 1952 paper."
- Not verified: the exact two-population wording, the "expected value of the sum" sentence, and whether the word
  "bandit" appears (the brief's belief that it does not is plausible; see F2.3, but I could not search the text).
- How a toy may say it: "Herbert Robbins restated the problem in 1952 and made it a standard puzzle in
  statistics." Avoid "invented".
- Confidence: medium.

**F2.3 Where the name "bandit" comes from.**
- Lattimore & Szepesvári, Ch. 1 (opening) and §1.4: the name dates from the 1950s, when Frederick Mosteller and
  Robert Bush ran learning experiments on mice in a T-maze and, for humans, a "two-armed bandit" machine with a
  left and a right arm. It was so called "in homage to the one-armed bandit", a lever slot machine, "'bandit'
  because they steal your money". §1.4 credits the name to Bush & Mosteller (1953).
- Bush, R. R., & Mosteller, F. (1953). A stochastic model with applications to learning. *Annals of
  Mathematical Statistics* 24(4), 559–585. doi:10.1214/aoms/1177728914 (Crossref record). **Not read**
  (Project Euclid bot check).
- Sutton & Barto p. 26 [PDF 48]: the k-armed bandit is "so named by analogy to a slot machine, or 'one-armed
  bandit,'" with k levers instead of one.
- Confidence: medium (good secondary; primary unread). L&S free-edition page numbers differ from print (the book
  says so), so cite L&S by section.

**F2.4 Lai & Robbins (1985): regret has to grow at least logarithmically.** Lai, T. L., & Robbins, H. (1985).
Asymptotically efficient adaptive allocation rules. *Advances in Applied Mathematics* 6(1), 4–22.
doi:10.1016/0196-8858(85)90002-8 (Crossref confirms).
- What I read: **not the paper** (ScienceDirect refused automated access). What others say, read in full:
  - Auer et al. (2002), abstract: Lai and Robbins showed the regret "has to grow at least logarithmically in the
    number of plays." p. 236 states the bound as E[T_j(n)] ≥ (ln n)/D(p_j‖p*) asymptotically for each worse arm
    j, "provided that the reward distributions satisfy some mild assumptions", where D is the Kullback–Leibler
    divergence between the worse arm's reward law and the best arm's.
  - Lattimore & Szepesvári §8.3: Lai and Robbins proved that no "reasonable" policy can do better, where
    reasonable means subpolynomial regret on all problems. Definition 16.1 calls such policies "consistent";
    §16.4: asymptotic optimality "via a consistency assumption first appeared" in Lai & Robbins.
- Careful phrasing for a toy: "Any method that does decently on every slot-machine setup must, in the long run,
  give up an amount of treats that keeps growing, at least like the logarithm of the number of pulls. How fast
  depends on how hard the arms are to tell apart."
- The condition matters: a rule that always pulls arm 1 has zero regret whenever arm 1 happens to be best; the
  bound applies to methods that must work on every problem. Auer's shorthand "for any allocation strategy" drops
  this condition.
- Confidence: medium (statement of the result via two reliable readers of it).

**F2.5 UCB1, exactly as Auer, Cesa-Bianchi & Fischer (2002) state it.** Auer, P., Cesa-Bianchi, N., & Fischer, P.
(2002). Finite-time analysis of the multiarmed bandit problem. *Machine Learning* 47(2–3), 235–256.
doi:10.1023/A:1013689704352 (Crossref confirms; a preliminary version was in ICML 1998, pp. 100–108, per the
paper's footnote).
- What I read: the full 22-page paper (Springer PDF; identical text at Cesa-Bianchi's site,
  https://homes.di.unimi.it/~cesabian/Pubblicazioni/ml-02.pdf). Figures rendered as images and read.
- **Figure 1, p. 237 ("Deterministic policy: UCB1"):** "Initialization: Play each machine once." Then, in a
  loop: play the machine j that maximizes x̄_j + √(2 ln n / n_j), where x̄_j is the average reward from machine
  j, n_j the number of times j has been played so far, and n the overall number of plays so far.
- **Reward assumption:** no knowledge of the reward distributions "apart from the fact that their support is in
  [0, 1]" (p. 237). Theorem 1 is stated for "arbitrary reward distributions P_1, ..., P_K with support in [0, 1]".
  p. 241 adds that Theorems 1–3 still hold if rewards are dependent across machines.
- **Theorem 1 bound (p. 237):** expected regret after any number n of plays is at most
  8 Σ_{i: μ_i < μ*} (ln n / Δ_i) + (1 + π²/3) Σ_j Δ_j, where Δ_i = μ* − μ_i.
- **"Uniformly over time":** abstract: optimal logarithmic regret "is also achievable uniformly over time";
  p. 237: UCB1 achieves "logarithmic regret uniformly over n". Meaning: the bound holds at every n, not only in
  the limit, unlike Lai & Robbins' asymptotic results (p. 236: "rather than only asymptotically").
- Bridge to Sutton & Barto: their UCB bonus c·√(ln t / N_t(a)) (F2.9) equals Auer's √(2 ln n / n_j) when
  c = √2 (my arithmetic, not a quote). S&B p. 44 [PDF 66] call their rule UCB1, "first developed by Auer,
  Cesa-Bianchi and Fischer (2002)."
- Confidence: high.

**F2.6 Auer et al.'s definition of regret.** p. 236.
- Regret of policy A after n plays = μ* n − Σ_{j=1}^{K} μ_j E[T_j(n)], with μ* = max_i μ_i and T_j(n) the number
  of plays of machine j in the first n plays.
- Their gloss: regret is the "expected loss" because the policy "does not always play the best machine".
- Note: regret is measured against the arm with the best **average** payout, not against the luckiest possible
  run of pulls.
- Confidence: high.

**F2.7 What Auer et al. say about ε-greedy.** p. 239 and Figure 3.
- Plain ε-greedy (play the best-average machine with probability 1−ε, a random one with probability ε): "the
  constant exploration probability ε causes a linear (rather than logarithmic) growth in the regret."
- The fix: let ε shrink; a rate of 1/n "allows to prove a logarithmic bound on the regret". Their ε_n-GREEDY sets
  ε_n = min{1, cK/(d²n)}, with c > 0 and 0 < d < 1; Theorem 3 needs d to be a lower bound on the gap between the
  best and second-best machine, i.e. some prior knowledge (p. 240).
- Experiments, p. 247: "An optimally tuned εn-GREEDY performs almost always best"; untuned, its performance
  "degrades rapidly". The heuristic UCB1-TUNED did "substantially better" than UCB1 but has no proven bound
  (p. 245).
- How a toy may say it: "A fixed ε pays the same exploration tax forever. Shrinking ε over time fixes that, if
  you tune it well." Do not say UCB always beats ε-greedy.
- Confidence: high.

**F2.8 Sutton & Barto's 10-armed testbed and Figure 2.2.** §2.3, pp. 28–30 [PDF 50–52].
- Setup: 2000 randomly generated 10-armed problems; each true value q*(a) drawn from N(0, 1); each reward drawn
  from N(q*(A_t), 1); 1000 steps per run; curves averaged over the 2000 runs; sample-average estimates starting
  at 0. Compared: greedy, ε = 0.1, ε = 0.01.
- p. 29: greedy leveled off at about 1 reward per step against a best possible of about 1.54; it "often got stuck
  performing suboptimal actions."
- p. 30: greedy found the optimal action in "only approximately one-third of the tasks"; ε = 0.1 usually found
  it earlier but "never selected that action more than 91% of the time"; ε = 0.01 improved more slowly but
  "eventually" would do better than ε = 0.1 on both measures.
- Note: within the 1000 steps plotted, ε = 0.1 is ahead; the ε = 0.01 claim is about longer runs (Exercise 2.3).
  p. 30 also notes the answer depends on the task (noisier rewards favor exploring; non-stationary tasks need it).
- Confidence: high.

**F2.9 Sutton & Barto §2.7, upper-confidence-bound selection.** pp. 35–36 [PDF 57–58].
- Eq. (2.10): A_t ≐ argmax_a [Q_t(a) + c √(ln t / N_t(a))]; if N_t(a) = 0, a counts as maximizing (so untried
  arms go first).
- Figure 2.4 (UCB c = 2 vs ε-greedy ε = 0.1): "UCB generally performs better than ε-greedy action selection,
  except in the first k steps". Exercise 2.8 asks about the spike at step 11.
- Caveat in the same section: UCB is harder than ε-greedy to extend beyond bandits; in large or changing
  problems it is "usually not practical".
- Confidence: high.

**F2.10 Sutton & Barto §2.8, gradient bandits and the baseline.** pp. 37–38 [PDF 59–60].
- Numerical preferences H_t(a), turned into probabilities by soft-max (2.11); after each reward the chosen
  action's preference moves by α(R_t − R̄_t)(1 − π_t(A_t)) and the others by −α(R_t − R̄_t)π_t(a) (2.12).
- R̄_t is the running average reward; it "serves as a baseline". Figure 2.5 shifts all true values to mean +4:
  with the baseline nothing changes; without it, performance is "significantly degraded".
- p. 44 [PDF 66]: gradient bandits are a special case of the gradient-based methods "introduced by Williams
  (1992)" (links to F4).
- Confidence: high.

**F2.11 Other bandit history in Sutton & Barto (for a history drawer).** pp. 43–44 [PDF 65–66].
- "The term action value is due to Watkins (1989)." The first use of ε-greedy "may also have been Watkins (1989,
  p. 187)", though earlier use seems likely to them.
- Thompson (posterior) sampling "often performs similarly to the best" of the chapter's simple methods (p. 43).
- The Gittins index gives optimal answers in special Bayesian cases but needs the full prior (p. 43).
- Confidence: high.

**F2.12 Whittle's "drop it over Germany" quip.** The discussion is "Discussion of Dr Gittins' Paper", *JRSS B*
41(2), 164–177, doi:10.1111/j.2517-6161.1979.tb01069.x (Crossref record); Gittins's paper itself is "Bandit
processes and dynamic allocation indices", pp. 148–164, doi:10.1111/j.2517-6161.1979.tb01068.x.
- What I read: **not the JRSS page** (paywalled). Only a course handout
  (https://cse-robotics.engr.tamu.edu/dshell/cs625/bandit-problem-quote.pdf) that quotes Sklar, Shih & Lavori
  quoting Whittle: Allied scientists in WWII worked on the problem, and the suggestion was made "that the problem
  be dropped over Germany, as the ultimate instrument of intellectual sabotage." That version contains an
  editorial bracket ("[their minds]"), so the full original sentence is not verified.
- Richard Weber's Cambridge lecture slides (https://www.statslab.cam.ac.uk/~rrw1/oc/ocgittins.pdf) quote two
  other Whittle lines (bandits as "information versus immediate payoff"), not this one.
- How a toy may use it: as a joke Whittle told in 1979 about how hard the problem was, quoting only the short
  fragment above, attributed. It is not a historical claim that anything was dropped.
- Confidence: low-medium (consistent secondhand wording; exact text and page unseen).

---

## 3. Q-learning, and the trial-and-error line it comes from

**F3.1 Watkins (1989), the thesis.** Watkins, C. J. C. H. (1989). *Learning from Delayed Rewards*. PhD thesis,
King's College, Cambridge. Scan: https://www.cs.rhul.ac.uk/~chrisw/new_thesis.pdf (241 pages, image only).
- What I read (rendered page images): title page, acknowledgments, corrigenda, contents, Ch. 5 pp. 55–70, Ch. 7
  pp. 81–96.
- Title page: "Christopher John Cornish Hellaby Watkins", "King's College", "Thesis Submitted for Ph.D.", "May,
  1989". Contents: Ch. 7 "Primitive Learning" p. 81; Appendix 1 "Convergence of One-Step Q-Learning" p. 220.
- p. 64: the action value is written Q(x, a) = ρ(x, a) + γ Σ_y P_xy(a) V(y).
- p. 96 introduces "one-step Q-learning": Q_{t+1}(x_t, a_t) = (1−α)Q_t(x_t, a_t) + α(r_t + γU_t^Q(x_{t+1})),
  "where α is a 'learning factor', a small positive number." The agent may act as it likes, but to be sure of
  finding the optimal action values it must try each action in each state many times.
- His own modesty, same page: it is "unlikely that nobody has considered this Monte-Carlo method before."
- The pages I read never explain why the letter Q was chosen (see F3.5).
- Confidence: high.

**F3.2 Watkins & Dayan (1992), the convergence proof.** Watkins, C. J. C. H., & Dayan, P. (1992). Technical
Note: Q-Learning. *Machine Learning* 8(3–4), 279–292. doi:10.1007/BF00992698 (Crossref confirms).
- What I read: the full paper (free Springer PDF), pages rendered and read.
- **Abstract, convergence sentence: the wording in the brief matches the printed abstract word for word** (I
  compared it against the page image). It begins "We show that Q-learning converges to the optimum action-values
  with probability 1".
- Relation to the thesis: the paper "presents and proves in detail a convergence theorem" based on the one
  "outlined in Watkins (1989)" (abstract; p. 279 says it presents "the proof outlined by Watkins (1989)").
- Update rule, eq. (1), p. 281: Q_n(x, a) = (1 − α_n) Q_{n−1}(x, a) + α_n [r_n + γ V_{n−1}(y_n)] if x = x_n and
  a = a_n, else unchanged; V_{n−1}(y) = max_b Q_{n−1}(y, b).
- Theorem, p. 282: given bounded rewards |r_n| ≤ ℛ, learning rates 0 ≤ α_n < 1, and, for every x and a, the sum
  of the rates used at (x, a) infinite and the sum of their squares finite, then Q_n(x, a) → Q*(x, a) with
  probability 1.
- p. 281: the result assumes a look-up table; "Watkins (1989) shows that Q-learning may not converge correctly
  for other representations."
- How a toy may say it: "In 1992 Watkins and Dayan proved that, when every action keeps being tried in every
  spot, the values are kept in a table, and the learning rate shrinks in the right way, Q-learning ends up with
  the best possible scores."
- Confidence: high.

**F3.3 Sutton & Barto's Q-learning box.** §6.5, p. 131 [PDF 153]; bibliographic remark p. 140 [PDF 162].
- Eq. (6.8): Q(S_t, A_t) ← Q(S_t, A_t) + α[R_{t+1} + γ max_a Q(S_{t+1}, a) − Q(S_t, A_t)]. The boxed algorithm
  ("Q-learning (off-policy TD control)") chooses actions ε-greedily from Q.
- They call it one of "the early breakthroughs in reinforcement learning". Convergence needs only that "all pairs
  continue to be updated" plus the usual step-size conditions.
- p. 140: Q-learning "was introduced by Watkins (1989), whose outline of a convergence proof was made rigorous by
  Watkins and Dayan (1992)." More general proofs: Jaakkola, Jordan & Singh (1994); Tsitsiklis (1994).
- Confidence: high.

**F3.4 Cliff walking (a maze example the toy can borrow).** Example 6.6, p. 132 [PDF 154].
- Undiscounted episodic gridworld; reward −1 per step; stepping into "The Cliff" gives −100 and sends the agent
  back to the start; ε-greedy with ε = 0.1.
- Q-learning learns the values of the optimal path along the cliff edge but sometimes falls off while exploring;
  Sarsa learns "the longer but safer path". Q-learning's online performance is worse; if ε is reduced over time
  both converge to the optimal policy.
- Good toy lesson: learning the best route is not the same as behaving safely while you are still exploring.
- Confidence: high.

**F3.5 Does "Q" stand for "quality"?** Partly documented, secondhand.
- Meyn, S., & Neu, G. (30 March 2022). "Where Do Q-Functions Come From?" Calvin Café: The Simons Institute Blog.
  https://blog.simons.berkeley.edu/?p=636 . They report that during the Simons Institute's Fall 2020 program, a
  response from Chris Watkins settled it: "the letter Q stands for quality".
- Watkins & Dayan (1992), abstract: Q-learning improves its "evaluations of the quality of particular actions at
  particular states."
- The thesis pages I read (F3.1) define Q without explaining the letter.
- How a toy may say it: "Q is usually read as 'quality': how good an action is in a given spot." Do not say the
  thesis says so.
- Confidence: medium.

**F3.6 Mnih et al. (2015), what made it "deep", and the 49 games.** Mnih, V., Kavukcuoglu, K., Silver, D., et al.
(2015). Human-level control through deep reinforcement learning. *Nature* 518(7540), 529–533.
doi:10.1038/nature14236 (Crossref: 19 authors; published 25 Feb 2015).
- What I read: the abstract on nature.com, and the body in DeepMind's hosted copy
  (https://storage.googleapis.com/deepmind-media/dqn/DQNNaturePaper.pdf).
- What made it deep (one sentence for the page): they used "a deep convolutional neural network to approximate
  the optimal action-value function", learning from raw screen pixels, where earlier Q-learning kept a table.
- The 49-games claim as stated: the agent, given "only the pixels and the game score as inputs", reached "a level
  comparable to that of a professional human games tester" across 49 Atari 2600 games, with the same algorithm,
  network and hyperparameters (abstract). Body: it beat the best earlier RL methods on 43 games and
  reached more than 75% of the human score on 29 games ("more than half").
- Same paper: RL "is known to be unstable or even to diverge" when a neural network represents the Q function,
  which is why the paper's design choices mattered (links to F3.2's table-only proof).
- Do not say "superhuman at 49 games" or "beat humans at Atari".
- Confidence: high.

**F3.7 Thorndike's puzzle-box cats (1898).** Thorndike, E. L. (1898). Animal intelligence: An experimental study
of the associative processes in animals. *Psychological Review*, Series of Monograph Supplements, Vol. II, No. 4
(Whole No. 8), June 1898.
- What I read: the 1898 monograph's own text (archive.org scan, identifier `animalintelligen00thoruoft`, OCR
  text), p. 13; and the 1911 reprint as Chapter 2 of *Animal Intelligence* on Classics in the History of
  Psychology (http://psychclassics.yorku.ca/Thorndike/Animal/chap2.htm). Public domain.
- What the cats did (1898, p. 13): put in a box with food outside, the cat "would show evident signs of
  discomfort and of an impulse to escape from confinement". It "does not pay very much attention to the food
  outside, but seems simply to strive instinctively to escape from confinement." Then:
  > "The cat that is clawing all over the box in her impulsive struggle will probably claw the string or loop or
  > button so as to open the door. And gradually all the other non-successful impulses will be stamped out and
  > the particular impulse leading to the successful act will be stamped in by the resulting pleasure, until,
  > after many trials, the cat will, when put in the box, immediately claw the button or loop in a definite way."
- Two cats (an old one, No. 13, and a sluggish one, No. 11) did not struggle; Thorndike let them out and fed
  them until they associated climbing out with food.
- The psychclassics transcription reads "strive selectively"; the 1898 scan and Sutton & Barto (p. 358) both read
  "instinctively". Quote the 1898 wording.
- Escape times falling "from 300 seconds to 6 or 7 seconds" is Sutton & Barto's summary (p. 358); I did not find
  those numbers in the pages I read.
- Confidence: high.

**F3.8 The Law of Effect, as worded in 1911.** Thorndike, E. L. (1911). *Animal Intelligence: Experimental
Studies*. Macmillan. Chapter V, "Laws and Hypotheses for Behavior", p. 244. Read at
http://psychclassics.yorku.ca/Thorndike/Animal/chap5.htm (page marker [p. 244] before the heading "Provisional
Laws of Acquired Behavior or Learning"). Public domain.
> "The Law of Effect is that: Of several responses made to the same situation, those which are accompanied or
> closely followed by satisfaction to the animal will, other things being equal, be more firmly connected with the
> situation, so that, when it recurs, they will be more likely to recur; those which are accompanied or closely
> followed by discomfort to the animal will, other things being equal, have their connections with that situation
> weakened, so that, when it recurs, they will be less likely to occur. The greater the satisfaction or
> discomfort, the greater the strengthening or weakening of the bond."
- Sutton & Barto quote the same passage and cite "(Thorndike, 1911, p. 244)" (p. 15).
- The name "Law of Effect" belongs to the 1911 book; the 1898 monograph describes the "stamping in" without that
  name, as far as I read.
- Sutton & Barto p. 15: Thorndike "later modified the law", and it has drawn controversy.
- Confidence: high.

**F3.9 Sutton & Barto's own sentences tying RL to Thorndike.**
- §1.7, p. 15 [PDF 37]: Thorndike was "Perhaps the first to succinctly express the essence of trial-and-error
  learning as a principle of learning". They then quote the Law of Effect (F3.8).
- §14.3 "Instrumental Conditioning", p. 358 [PDF 380]: they describe the puzzle boxes and say essential features
  of RL algorithms "correspond to features of animal learning described by the Law of Effect": RL is selectional
  (try alternatives, compare consequences) and associative (tie the winners to situations).
- p. 16 [PDF 38]: the word "reinforcement" in animal learning first appeared, to their knowledge, in the 1927
  English translation of Pavlov.
- Confidence: high.

---

## 4. Policy gradients

**F4.1 Williams (1992): REINFORCE, the acronym, and the update.** Williams, R. J. (1992). Simple statistical
gradient-following algorithms for connectionist reinforcement learning. *Machine Learning* 8(3–4), 229–256.
doi:10.1007/BF00992696 (Crossref confirms).
- What I read: the full paper (free Springer PDF); pp. 233–236 rendered and read.
- p. 234: each weight changes by Δw_ij = α_ij (r − b_ij) e_ij, where α_ij is a "learning rate factor", b_ij a
  "reinforcement baseline", and e_ij = ∂ ln g_i/∂w_ij the "characteristic eligibility". The baseline must be
  conditionally independent of the unit's output given the weights and input; α_ij is nonnegative.
- **Acronym, exactly as printed:** "REward Increment = Nonnegative Factor × Offset Reinforcement ×
  Characteristic Eligibility". The capitals spell R-E-I-N-F-O-R-C-E.
- Theorem 1 (p. 234): the average update points in a direction that does not decrease expected reinforcement;
  with one shared rate α, the expected update equals α times the gradient of expected reinforcement.
- Confidence: high.

**F4.2 The baseline.** Williams p. 236; Sutton & Barto §13.4.
- Williams: all his earlier examples use b = 0, but "reinforcement comparison" (Sutton 1984), subtracting a
  running average r̄ of past reward, also fits REINFORCE (eqs. 9–10). His analysis gives no basis for choosing a
  baseline, but it is "generally believed" that reinforcement comparison performs better.
- Sutton & Barto p. 329 [PDF 351]: a baseline "leaves the expected value of the update unchanged" but can change
  its variance a lot; same idea as the gradient-bandit baseline (F2.10).
- Confidence: high.

**F4.3 Sutton & Barto Chapter 13 (pages for the toy's "further reading").**
- §13.3 "REINFORCE: Monte Carlo Policy Gradient", pp. 326–328 [PDF 348–350]. Update (13.8):
  θ_{t+1} ≐ θ_t + α G_t ∇π(A_t|S_t, θ_t) / π(A_t|S_t, θ_t). Plain reading on p. 327: move the parameters to make
  the action taken more likely, in proportion to the return, and inversely to how likely the action already was.
  It uses whole-episode returns, so it is Monte Carlo and may have "high variance" (p. 329).
- §13.4 "REINFORCE with Baseline", p. 329 [PDF 351]. Update (13.11): replace G_t with G_t − b(S_t).
- Bibliographic remark, p. 338 [PDF 360]: "REINFORCE is due to Williams (1987, 1992)."
- Typo to avoid copying: p. 327 prints "(Willams, 1992)".
- Confidence: high.

---

## 5. Specification gaming, reward hacking, and measures that become targets

**F5.1 Krakovna et al. (21 April 2020), DeepMind blog.** Krakovna, V., Uesato, J., Mikulik, V., Rahtz, M.,
Everitt, T., Kumar, R., Kenton, Z., Leike, J., & Legg, S. "Specification gaming: the flip side of AI ingenuity."
DeepMind blog. Now served at https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/
(the /discover/blog/ address redirects there). Read in full.
- **Definition:** specification gaming is "a behaviour that satisfies the literal specification of an objective
  without achieving the intended outcome." (British spelling as printed.)
- **LEGO example** (credited to Popov et al. 2017): the goal was a red block on top of a blue one; the reward was
  the height of the red block's bottom face when not touching the block; instead of stacking, "the agent simply
  flipped over the red block to collect the reward."
- **Cause:** "caused by misspecification of the intended task, rather than any flaw in the RL algorithm." They
  also note that a better RL algorithm can find stranger loopholes, so getting the specification right matters
  more as algorithms improve.
- **Tone about the fix:** gaming shows the "ingenuity" of algorithms; from a benchmark view it is even "a good
  sign". But specification gaming "is far from solved", and they list three open challenges (capturing the
  task in a reward, avoiding mistaken assumptions, avoiding reward tampering).
- **Count:** "around 60 examples so far" (as of April 2020).
- On shaping (links to F5.6): shaping rewards "can change the optimal policy if they are not potential-based".
  The blog describes CoastRunners as a "shaping reward for hitting green blocks" (compare F5.4).
- A human-feedback example: a grasping agent "learned to fool the human evaluator by hovering between the camera
  and the object" (Christiano et al. 2017).
- Confidence: high.

**F5.2 Krakovna's examples list (2018 post and spreadsheet).** Krakovna, V. (2 April 2018). "Specification gaming
examples in AI." https://vkrakovna.wordpress.com/2018/04/02/specification-gaming-examples-in-ai/ . Read in full,
with comments.
- Her description: a solution that "literally satisfies the stated objective but fails to solve the problem
  according to the human designer's intent".
- **Comment worth having for law and policy readers.** Stuart Russell (2 April 2018) objected that "gaming" and
  "hack" suggest the system knows the user's intent and violates it; he called these "errors in specifying the
  objective, period." Krakovna replied that she agreed and added a sentence to the post to say so.
- **Spreadsheet** (linked from the post; downloaded as CSV on 24 Dec 2026): **90 example rows**, in sections for
  evolutionary and genetic algorithms, LLMs, RL, and other. By "Type of system": RL with a specified reward 26,
  LLM agents 16, genetic algorithms 11, evolutionary algorithms 8, LLM chatbots 8, evolved creatures 7, RL with
  reward modeling 6, search algorithms 4, image generation 2, evolved organisms 1, unknown 1.
- Rows the toy may cite: "Bicycle" (Randløv & Alstrøm 1998), "Soccer" (Andre and Teller, "cited as a personal
  communication in Ng et al, 1999"), "Boat race" (Amodei & Clark 2016), "Lego stacking" (Popov et al. 2017).
- The count grows; give it with a date ("about 90 as of December 2026").
- Confidence: high (count as of the download date).

**F5.3 Amodei et al. (2016), "Concrete Problems in AI Safety".** Amodei, D., Olah, C., Steinhardt, J.,
Christiano, P., Schulman, J., & Mané, D. arXiv:1606.06565 (read v2, 25 Jul 2016, in full).
- **The five problems:** avoiding negative side effects; avoiding reward hacking; scalable oversight (the
  abstract calls it "scalable supervision"); safe exploration; robustness to distributional shift (the Section 7
  heading says "Distributional Change"). The abstract groups them as: wrong objective (side effects, reward
  hacking), objective too expensive to check often (scalable supervision), bad behavior while learning (safe
  exploration, distributional shift).
- **The cleaning robot is explicitly made up:** "a fictional robot whose job is to clean up messes in an office".
  All its behaviors are illustrations, not reported incidents.
- **Reward-hacking sentence: the brief's recalled wording matches the paper word for word**, for the robot that
  is rewarded "for achieving an environment free of messes". The sentence goes on: "so they can't tell it about
  new types of messes."
- Section 4 adds that a robot rewarded for not seeing messes "might simply close its eyes", and one rewarded for
  cleaning messes "may intentionally create work". It cites one real case from evolved circuits: a circuit meant
  to keep time became a radio picking up a nearby PC's emissions.
- The paper's Goodhart line, "when a metric is used as a target, it ceases to be a good metric", is attributed to
  Goodhart [63] (Goodhart's 1984 book). It is a paraphrase, not Goodhart's wording (see F5.8–F5.9).
- Confidence: high.

**F5.4 OpenAI (21 Dec 2016), CoastRunners.** Clark, J., & Amodei, D. "Faulty reward functions in the wild."
OpenAI blog. https://openai.com/index/faulty-reward-functions/ . Read in full.
- **Whose reward?** The game's own score. CoastRunners "does not directly reward the player's progression around
  the course"; players score by hitting targets along the route. OpenAI "assumed the score the player earned
  would reflect the informal goal of finishing the race" and put the game in an internal racing benchmark. The
  targets let the agent "gain a high score without having to finish the course".
- **The behavior: the brief's recalled details all match.** The agent finds "an isolated lagoon", turns "in a
  large circle", knocks over three targets timed so they have repopulated, and keeps going despite "repeatedly
  catching on fire", crashing into other boats, and going the wrong way.
- **Score comparison:** a score "on average 20 percent higher than that achieved by human players". This compares
  points, not race results.
- Fixes they float: learning from demonstrations, human feedback, transfer from similar games.
- Note: DeepMind (F5.1) later described the targets as a shaping reward. Both views fit: from the race's point of
  view, the points are a proxy.
- Confidence: high.

**F5.5 Randløv & Alstrøm (1998), the bicycle that rode in circles.** Randløv, J., & Alstrøm, P. (1998). Learning
to drive a bicycle using reinforcement learning and shaping. *Proceedings of ICML 1998*, pp. 463–471 (pages per
ML Anthology, https://mlanthology.org/icml/1998/randlv1998icml-learning/). No DOI.
- What I read: the 9-page paper, mirrored at https://gwern.net/doc/reinforcement-learning/model-free/1998-randlov.pdf
  (not a publisher copy). A simulated bicycle learned with the Sarsa(λ) algorithm.
- p. 6 of the PDF: in their first experiments they rewarded driving towards the goal but did not punish driving
  away from it, so "the agent drove in circles with a radius of 20–50 meters around the starting point". They add
  that such circles are physically very stable on a bicycle. They agree that such reward functions must be
  designed "with great care".
- Shaping still paid off: without it, learning to reach the goal would have been impractical.
- Confidence: medium-high (text read; mirror, not publisher).

**F5.6 Ng, Harada & Russell (1999), potential-based shaping.** Ng, A. Y., Harada, D., & Russell, S. (1999).
Policy invariance under reward transformations: Theory and application to reward shaping. *Proceedings of ICML
1999*, pp. 278–287 (ML Anthology). Read in full: https://people.eecs.berkeley.edu/~russell/papers/icml99-shaping.pdf
(same text at https://ai.stanford.edu/~ang/papers/shaping-icml99.pdf).
- **Bicycle**, as they retell Randløv & Alstrøm: rewarded for progress toward the goal, the agent "learned to ride
  in tiny circles near the start state" because riding away cost nothing. (Randløv's own paper says circles of
  20–50 m; F5.5.)
- **Soccer robot**: trained by David Andre and Astro Teller "(personal communication)". Given a reward for
  touching the ball, it learned to stay next to the ball and "vibrated," touching it as often as possible. This
  is a secondhand report, not a published experiment.
- **Theorem 1** (PDF p. 4): call a shaping reward F potential-based if some real function Φ over states gives
  **F(s, a, s′) = γΦ(s′) − Φ(s)** for all s, a, s′. Then being potential-based is necessary and sufficient to
  guarantee consistency with the optimal policy, in this sense:
  - Sufficiency: if F is potential-based, every optimal policy with the shaped reward R + F is also optimal for R,
    and vice versa.
  - Necessity: if F is not potential-based, then there exist transition dynamics and a reward function for which
    no optimal policy under R + F is optimal under R.
- **The sense of "only":** without prior knowledge of the dynamics and reward, potential-based shaping is the only
  kind that comes with a guarantee. A non-potential shaping reward may happen to be harmless in a particular
  problem; it just has no guarantee (abstract: other transformations "may yield suboptimal policies unless further
  assumptions are made").
- Why it fixes circling: around a loop the potential differences cancel (exactly, in the undiscounted case), so
  going in circles earns nothing.
- How a toy may say it: "Give hints like heights on a map: a bonus for each step uphill toward the goal, the same
  penalty for each step back down. A loop then earns nothing, so the best route stays the best route."
- Confidence: high.

**F5.7 Sutton & Barto on rewarding "what, not how".** §3.2, p. 54 [PDF 76].
- A chess agent should be rewarded only for winning, not for subgoals like taking pieces; otherwise it might take
  pieces "even at the cost of losing the game". The reward signal says "what you want achieved, not how you want
  it achieved." Footnote 5: prior knowledge belongs in the initial policy or value function instead.
- §17.4 "Designing Reward Signals" (p. 469) covers shaping (from B. F. Skinner) and inverse RL.
- Typo to avoid copying: the 2020 PDF prints "aining control of the center" (for "gaining").
- Confidence: high.

**F5.8 Goodhart's own law (1975).** Goodhart, C. A. E. "Problems of Monetary Management: The U.K. Experience."
Presented at the Reserve Bank of Australia's Conference in Monetary Economics, Sydney, July 1975; published in
*Papers in Monetary Economics*, Vol. I (RBA, **1976**). Reprinted in Courakis, A. S. (ed.) (1981), *Inflation,
Depression, and Economic Policy in the West*, and in Goodhart (1984), *Monetary Theory and Practice*.
- What I read: **not the paper.** The RBA's own bibliography (Chiang, S., & Power, M. (1990), RDP 9013, "Conference
  Volumes", https://www.rba.gov.au/publications/rdp/1990/9013/conference-volumes.html) lists it in the 1976 volume
  with the footnote: "This paper contains the first reference to what became known as 'Goodhart's Law'."
- Wording widely given (and in the brief): "Any observed statistical regularity will tend to collapse once
  pressure is placed upon it for control purposes." Wikipedia cites the 1981 reprint, p. 116. I could not see any
  version of the page.
- Hoskin (1996, note 1, starting p. 279) adds that the law as originally defined "referred only, it must be said,
  to the money beloved of monetarists".
- Confidence: medium (wording consistent across secondaries; primary unseen). "1975" is fine for the conference;
  the printed volume is 1976.

**F5.9 Who said "When a measure becomes a target..." (Hoskin 1996, Strathern 1997).**
- Strathern, M. (1997). "'Improving ratings': audit in the British University system." *European Review* 5(3),
  305–321. doi:10.1002/(SICI)1234-981X(199707)5:3<305::AID-EURO184>3.0.CO;2-4. Read in full (archive.org copy of
  the Cambridge-hosted PDF). **p. 308**: "When a measure becomes a target, it ceases to be a good measure." It is
  her sentence, about 2.1 exam grades. The next sentence but one says "Hoskin describes this as 'Goodhart's law'".
- Hoskin, K. (1996). "The 'awful idea of accountability': inscribing people into the measurement of objects." In
  *Accountability: Power, Ethos and the Technologies of Managing*, pp. 265–282. London: International Thomson
  Business Press. Read (scan at https://gwern.net/doc/statistics/decision/1996-hoskin.pdf). **p. 265** opens:
  "'Goodhart's Law' – that every measure which becomes a target becomes a bad measure".
- So: Goodhart (1975) was about statistical regularities used for monetary control. Hoskin (1996) generalized it to
  measures and targets. Strathern (1997) wrote the popular sentence. Gao et al. (2023) and Amodei et al. (2016)
  both use measure/metric paraphrases.
- Wikipedia's block quote of Strathern changes one clause; quote the scan.
- Confidence: high.

**F5.10 The Hanoi rat bounty (1902).** Vann, M. G. (2003). Of rats, rice, and race: The Great Hanoi Rat Massacre,
an episode in French colonial history. *French Colonial History* 4, 191–203. doi:10.1353/fch.2003.0027 (Crossref
confirms).
- What I read: **not the 2003 article** (Project MUSE served a verification page). Vann's own later retellings:
  - Freakonomics Radio, Episode 96, "The Cobra Effect" (11 Oct 2012), transcript at
    https://freakonomics.com/podcast/the-cobra-effect-2/ .
  - Interview by Marc Jason Gilbert, *World History Connected* 15(2) (2018), read via the mirror
    https://distantreader.org/stacks/journals-ojs/whc/whc-3804.htm (the journal's own site returned 503).
  - Interview by Ivan Franceschini, *Made in China Journal* (20 Aug 2020),
    https://madeinchinajournal.com/2020/08/20/the-great-hanoi-rat-hunt/ .
- What Vann says, consistently: the bounty was paid per rat **tail** (so city hall would not fill with dead rats);
  after about three months officials found tailless rats outside Hanoi and **rat farms** in suburban villages; there
  was also a rat-smuggling network across Tonkin (2018, 2020). The archive dossier (April–July 1902) shows daily
  kills climbing past 20,000 on the worst day, then falling to zero, with "nothing in the dossier to explain" it
  (2020).
- Details vary between tellings: "a penny" (2018) vs "a few cents" (2020); city hall (2012, 2018) vs police
  station (2020); one rat farm (2012) vs farms (2018, 2020).
- Tone note for the page: Vann tells this as a story of Vietnamese agency under colonial rule and of colonial
  "arrogance" (Atlas Obscura, 6 June 2017), not as locals cheating. Frame it as an incentive that rewarded the
  wrong thing.
- How a toy may say it: "In 1902 the French colonial government in Hanoi paid people for rat tails. The historian
  Michael Vann found records that people began cutting off tails and releasing the rats, and some farmed rats."
  Avoid an exact bounty amount.
- Confidence: medium (the historian's own consistent accounts; the 2003 article's wording and sources unseen).

**F5.11 The "cobra effect".**
- The term: Siebert, H. (2001). *Der Kobra-Effekt: Wie man Irrwege der Wirtschaftspolitik vermeidet*. Stuttgart:
  Deutsche Verlags-Anstalt (2nd ed. 2002). Records seen in search results (Perlentaucher, EconBiz); book not read.
- The Delhi cobra-bounty story: **no primary source found.** On Freakonomics (2012) it is told by finance professor
  Vikas Mehrotra, with "Apparently" and no source. Vann, same episode: "I'm pushing for the rat effect, in lieu of
  the cobra effect."
- Wikipedia says Vann argues the cobra story "cannot be proven"; I did not find that statement in the transcript.
- Label it on the page as an anecdote ("a story economists tell"), not history.
- Confidence: the book record medium; the cobra story itself unverified.

**F5.12 A recent, well-measured case: Gao, Schulman & Hilton (2023).** "Scaling Laws for Reward Model
Overoptimization." *Proceedings of ICML 2023*, PMLR 202:10835–10866 (PMLR record,
https://proceedings.mlr.press/v202/gao23h.html). arXiv:2210.10760 (read v1, 19 Oct 2022: abstract, introduction,
Figure 1–2 captions).
- What they measured: in a synthetic setup, a fixed "gold-standard" reward model plays the role of humans and
  labels data to train a smaller proxy reward model. A policy is optimized against the proxy (by RL or by
  best-of-n sampling), and they track the gold score as the policy drifts from where it started (KL distance).
- Finding: the gold reward "initially increases and later decreases" (Figure 1 caption). They fit
  R_bon(d) = d(α − βd) and R_RL(d) = d(α − β log d), with d the square root of the KL distance; the coefficients
  scale smoothly with proxy-model size. In their RL setup a KL penalty did not improve the gold-score frontier.
- Notes: no human raters in the measured loop; the "true goal" is itself a model. The paper frames the effect as
  Goodhart's law.
- How a toy may say it: "Push too hard on a learned stand-in for what people want, and the real score rises at
  first, then falls."
- Confidence: high (for what is stated; I did not check the fits).

---

## 6. Definitions for plain-words copy

**F6.1 Regret.** Auer et al. (2002), p. 236 (F2.6): μ* n − Σ_j μ_j E[T_j(n)].
- Plain words: "expected treats lost compared with always pulling the best arm (best on average) from the very
  first pull."
- Lattimore & Szepesvári §4.9 credit Robbins (1952) with introducing regret (medium; F2.2).
- Confidence: high for the definition.

**F6.2 Exploration vs exploitation.** Sutton & Barto §2.1, p. 26 [PDF 48]; Auer et al. abstract.
- S&B: choosing a current-best ("greedy") action is "exploiting"; choosing another is "exploring", because it
  improves your estimate of that action. Exploiting is right for the next step, but exploring "may produce the
  greater total reward in the long run." You cannot do both with one choice, hence the "conflict".
- S&B's second analogy, same page: a doctor choosing between experimental treatments for a series of seriously ill
  patients (fits Thompson, F2.1).
- Auer: a balance between "exploring the environment to find profitable actions" and "taking the empirically best
  action as often as possible".
- Confidence: high.

**F6.3 Discount factor γ, and an off-by-one trap.**
- Sutton & Barto §3.3, p. 55 [PDF 77], eq. (3.8): G_t = Σ_{k≥0} γ^k R_{t+k+1}, with 0 ≤ γ ≤ 1 called the
  "discount rate". Their sentence: a reward received k time steps in the future is worth γ^(k−1) times its
  immediate value (because the very next reward, R_{t+1}, gets γ^0). γ = 0 is "myopic"; γ near 1 is
  "farsighted".
- Watkins & Dayan (1992) p. 280: rewards "received s steps hence" are worth less than rewards now "by a factor of
  γ^s" (0 < γ < 1).
- Both are right under their own counting. The brief's "a reward k steps later counts γ^k" matches Watkins &
  Dayan's convention but is off by one against S&B's sentence. Safe copy: "the next treat counts in full; every
  extra step of waiting multiplies a treat's value by γ."
- Confidence: high.

**F6.4 Learning rate α as a blend of old and new.**
- Watkins & Dayan eq. (1), p. 281: new Q = (1 − α_n) × old Q + α_n × [r_n + γ V(y_n)]. A literal weighted blend
  of the old estimate and the new target. Watkins (1989, p. 96) writes it the same way and calls α a "learning
  factor".
- Sutton & Barto (2.4), p. 31 [PDF 53]: NewEstimate ← OldEstimate + StepSize [Target − OldEstimate]; the bracket is
  "an error in the estimate". Same form as Q-learning (6.8).
- α = 1 replaces the old value with the new target; small α changes slowly. A constant α keeps tracking recent
  experience and never fully settles, which S&B (§2.5, p. 33) call desirable when the world changes. A guaranteed
  settle needs Σα = ∞ and Σα² < ∞ (S&B eq. 2.7; Watkins & Dayan's theorem).
- Confidence: high.

---

## Commonly misstated (what the page must avoid)

1. **"Safety, §11.10."** It is §11.9, "Practical Challenges Associated with Safety", p. 429; §11.10 is the Summary.
2. **"Q-learning, §11.3–11.5" as if all three were Q-learning.** §11.4 is Monte Carlo sampling; Q-learning is
   §11.5.1 (p. 399).
3. **"§11.2.2 ε-greedy" or similar sub-numbers.** The 2nd edition prints no subsections under §11.2 (the 1st
   edition's 9.2.1–9.2.3 are gone from the contents).
4. **"Robbins invented the bandit problem."** Thompson (1933) came first; Robbins (1952) restated it and made it a
   standard problem.
5. **"Robbins named it the bandit problem."** The name is credited to Bush & Mosteller's 1953 "two-armed bandit"
   machine (medium confidence; F2.3).
6. **"Every algorithm's regret must grow logarithmically."** The lower bound is asymptotic, about expected regret,
   and covers methods that must work on every problem (consistent policies).
7. **"UCB always beats ε-greedy."** In Auer et al.'s experiments a well-tuned decreasing-ε rule "performs almost
   always best"; S&B show UCB (c = 2) beating ε = 0.1 on their testbed, and say UCB is hard to use beyond bandits.
8. **"Greedy never finds the best arm."** On S&B's testbed it found it in about one-third of tasks.
9. **"ε = 0.01 beats ε = 0.1"** without "eventually": within the 1000 steps of Figure 2.2, ε = 0.1 is ahead.
10. **"Q stands for quality, as Watkins wrote in his thesis."** It is Watkins's answer as reported in 2022; the
    1992 abstract talks about "quality". The thesis pages I read do not explain the letter.
11. **"Q-learning always finds the optimal policy."** Proven for tables, with every action tried everywhere
    infinitely often, bounded rewards and the right step sizes; not for neural networks (Mnih: unstable or
    divergent without care).
12. **"Watkins and Dayan invented Q-learning in 1992."** Watkins introduced it in his 1989 thesis; the 1992 paper
    gives the full proof he had outlined.
13. **"DQN beat humans at 49 Atari games."** The paper says "a level comparable to that of a professional human
    games tester" across 49 games; above 75% of the human score on 29.
14. **REINFORCE spelled out loosely.** Use Williams's exact expansion (F4.1); "Offset Reinforcement" is the r − b
    baseline idea.
15. **CoastRunners: "the researchers wrote a bad reward."** The reward was the game's own score. "20 percent
    higher than humans" is points, and the agent did not finish the race.
16. **Amodei's cleaning robot as if it happened.** It is "a fictional robot"; its behaviors are illustrations.
17. **Specification gaming as AI "cheating" or knowing intent.** DeepMind: caused by misspecification, not an
    algorithm flaw. Russell: "errors in specifying the objective, period."
18. **Mixing the bicycle sources.** Randløv & Alstrøm: circles of 20–50 m around the start; Ng et al.: "tiny
    circles near the start state". Pick one and cite it.
19. **The vibrating soccer robot as a published experiment.** It is a personal communication from Andre and Teller,
    reported by Ng et al.
20. **"Any shaping reward changes the optimal policy" / "only potential-based shaping works."** Potential-based
    shaping is guaranteed to keep the optimal policy; other shaping may or may not, with no guarantee.
21. **"Goodhart said 'When a measure becomes a target, it ceases to be a good measure.'"** That is Strathern
    (1997, p. 308); Hoskin (1996, p. 265) had an earlier variant. Goodhart's 1975 law was about statistical
    regularities used for control.
22. **Hanoi details stated too precisely** (an exact bounty amount; "one inspector found one farm"). Vann's
    tellings vary; keep to tails, tailless rats, and rat farms.
23. **The cobra effect as documented history.** No primary source found; the term is from Siebert (2001).
24. **Whittle's full Germany sentence as a verified quote.** Only a fragment is verified, secondhand.
25. **Thorndike's "Law of Effect" dated 1898.** The 1898 monograph describes "stamping in"; the named law is in
    the 1911 book, p. 244. Also the cats "strive instinctively" (1898), not "selectively" (a transcription error
    online).
26. **The discount off-by-one** (F6.3).
27. **Copying source typos:** S&B "(Willams, 1992)" (p. 327) and "aining control" (p. 54).
28. **Implying Aggarwal discusses Thompson, Robbins, Thorndike, Krakovna, Goodhart or Ng et al.** None is in
    Chapter 11's reference list.

---

## Could not verify (Low / unverified, collected)

- **Robbins (1952), primary text.** AMS and Project Euclid served bot checks. The two-population framing, the
  "expected sum" wording, and whether "bandit" appears are unverified (F2.2).
- **Bush & Mosteller (1953), primary text** (Project Euclid bot check). Whether "two-armed bandit" appears there is
  known only through Lattimore & Szepesvári.
- **Lai & Robbins (1985), primary text** (ScienceDirect refused automated access). The result is stated via Auer
  et al. and Lattimore & Szepesvári (F2.4).
- **Whittle's remark in the Gittins (1979) discussion:** full wording and page (JRSS B, paywalled).
- **Goodhart (1975/1976), primary wording and page** (not online; F5.8).
- **Vann (2003), article text** (Project MUSE verification page). Bounty amount, dates and documentary sources
  rest on his interviews (F5.10).
- **Siebert (2001)** contents, and any primary record of a Delhi cobra bounty (F5.11).
- **Wikipedia's claim that Vann said the cobra story "cannot be proven"**: not found in the cited Freakonomics
  transcript.
- **Aggarwal 2nd-ed. chapter body:** whether §11.2 keeps naive / ε-greedy / upper-bounding headings; whether
  §11.6.2 names REINFORCE; what §11.9 says and whether it cites Amodei et al.
- **Thorndike escape times "300 seconds to 6 or 7 seconds"**: Sutton & Barto's summary; not found in the pages I
  read of the 1898 monograph.
- **Williams (1987)**, the earlier REINFORCE report S&B cite alongside 1992: not looked at.
- **Popov et al. (2017)** (LEGO) and **Christiano et al. (2017)** (grasping): read only as summarized by DeepMind.

---

## 7. Toy 11.3 (policy gradients): added facts

*Added 24 Dec 2026 (v1.1) for toy 11.3, "Learn the Habit". Same confidence key and quote policy as above. Sutton &
Barto pages: printed first, PDF in brackets (offset 22). Where I saw each quote is given inline; "rendered" means I
read the page image, not only the PDF's text layer.*

**F7.1 Aggarwal §11.6, restated from F1.1, and the cite for this toy.**

| Section | Title as printed | Starts p. |
|---|---|---|
| 11.6 | Policy Gradient Methods | 407 |
| 11.6.1 | Finite Difference Methods | 408 |
| 11.6.2 | Likelihood Ratio Methods | 409 |
| 11.6.3 | Actor-Critic Methods | 411 |
| 11.6.4 | Continuous Action Spaces | 413 |

- The registry's "§11.6" for this toy is right (F1.2). The update the toy shows (raise the log-odds of what you did,
  scaled by reward minus a baseline) is the likelihood-ratio family, §11.6.2. **Better cite: "§11.6 (likelihood-ratio
  methods, §11.6.2)".** The bandit setting itself is §11.2 (pp. 391–392).
- I could not see whether §11.2 or §11.6.2 mentions the gradient bandit or a baseline (chapter body paywalled).
- Confidence: high for titles and pages; section contents unread.

**F7.2 Sutton & Barto §2.8: the rule, exactly.** p. 37 [PDF 59]; equations read from the rendered page.
- Each action has a preference H_t(a); "the preference has no interpretation in terms of reward". Adding 1000 to all
  preferences changes nothing.
- **Eq. (2.11):** Pr{A_t = a} ≐ e^{H_t(a)} / Σ_{b=1}^{k} e^{H_t(b)} ≐ π_t(a). Initially all preferences are equal
  (e.g., H_1(a) = 0), so every action is equally likely.
- **The name, exactly:** probabilities follow "a *soft-max distribution* (i.e., Gibbs or Boltzmann distribution)".
- **Eq. (2.12):** H_{t+1}(A_t) ≐ H_t(A_t) + α(R_t − R̄_t)(1 − π_t(A_t)), and H_{t+1}(a) ≐ H_t(a) − α(R_t − R̄_t)π_t(a)
  for all a ≠ A_t, where α > 0 is a step size.
- **The baseline:** R̄_t is "the average of the rewards up to but not including time t (with R̄_1 ≐ R_1)", computed
  incrementally (§2.4, or §2.5 if the problem is nonstationary). It "serves as a baseline with which the reward is
  compared."
- **Footnote 1, same page:** "In the empirical results in this chapter, the baseline R̄_t also included R_t." So the
  text's definition leaves out the current treat, while the book's own figures put it in. A toy that updates the
  average *after* the preference step matches the text's definition (my note, not the book's).
- **Every jar moves, not only the chosen one:** "The non-selected actions move in the opposite direction."
- Exercise 2.9: with two actions the soft-max is the logistic (sigmoid) function.
- Confidence: high.

**F7.3 Sutton & Barto's derivation: the gradient bandit as stochastic gradient ascent.** Boxed passage "The Bandit
Gradient Algorithm as Stochastic Gradient Ascent", pp. 38–40 [PDF 60–62].
- Exact gradient ascent would be eq. (2.13): H_{t+1}(a) ≐ H_t(a) + α ∂E[R_t]/∂H_t(a), with E[R_t] = Σ_x π_t(x) q*(x)
  (p. 38). The updates (2.12) "are equal to (2.13) in expected value", making the algorithm "an instance of stochastic
  gradient ascent" (p. 38).
- **The baseline condition, p. 39:** "B_t, called the baseline, can be any scalar that does not depend on x" (x runs
  over actions). It may be added because the gradient sums to zero over all actions: the probabilities always sum to
  one.
- The proof swaps the unknown q*(A_t) for the sampled R_t, "permitted because E[R_t|A_t] = q*(A_t)" (p. 39), and uses
  ∂π_t(x)/∂H_t(a) = π_t(x)(1_{a=x} − π_t(a)), shown by the quotient rule on p. 40.
- **p. 40, the summary:** "the expected update of the gradient bandit algorithm is equal to the gradient of expected
  reward". Next sentence: "This assures us that the algorithm has robust convergence properties."
- **p. 40, the exact wording on baselines:** "we did not require any properties of the reward baseline other than that
  it does not depend on the selected action." Zero or 1000 would still give stochastic gradient ascent; the choice
  "does not affect the expected update" but "does affect the variance of the update and thus the rate of
  convergence"; the average "may not be the very best, but it is simple and works well in practice."
- Caution: the "robust convergence" sentence is not a proof that the best arm is found. Mei et al. (2023) say S&B
  assert it "without rigorous justification", and stationary-point convergence would not rule out a wrong arm
  (F7.8). Global proofs came in 2023–2024.
- Confidence: high.

**F7.4 Figure 2.5: baseline or none, two step sizes.** Text p. 37; figure p. 38 [PDF 60], rendered and read.
- Setup: a variant of the 10-armed testbed whose true values come from a normal with mean +4 "instead of zero (and
  with unit variance as before)". Four curves: α = 0.1 and α = 0.4, each with and without the baseline ("without" means
  R̄_t taken as constant zero). y-axis "% Optimal action"; x-axis steps 1 to 1000. Caption: the q*(a) are "near +4
  rather than near zero". The number of runs is not restated for this figure (the §2.3 testbed averages 2000
  problems; F2.8).
- Text, p. 37: the upward shift "has absolutely no effect" with the baseline, which "instantaneously adapts to the new
  level"; without it, performance is "significantly degraded".
- **Values read off the plot (approximate, ±3 points), at step 1000:** with baseline, α = 0.1 ≈ 85%, α = 0.4 ≈ 74%;
  without baseline, α = 0.1 ≈ 48%, α = 0.4 ≈ 27%. With the baseline, α = 0.4 climbs fastest (about 70% by step 150)
  and is overtaken by α = 0.1 near step 200.
- For the toy's claim (b): the big step's early lead and lower plateau is the book's own picture of committing early,
  sometimes to the wrong arm. That reading is mine; the book does not say why the curves cross.
- A synthesis to keep in mind (mine, not S&B's): with rewards near +4 and no baseline, R − 0 is almost always
  positive, so every pull raises the pulled arm's odds. Chung et al. (2021) call that "committal" behavior (F7.11).
  S&B put the difference down to variance (p. 40).
- Confidence: high for setup and text; medium-high for the numbers read off the plot.

**F7.5 Figure 2.6, the parameter study (who wins on the testbed).** §2.10 "Summary", pp. 42–43 [PDF 64–65]; figure
rendered and read.
- Methods: ε-greedy (parameter ε), gradient bandit (α), UCB (c), and greedy with optimistic initial values Q_0 (with
  α = 0.1). y-axis: average reward over the first 1000 steps ("proportional to the area under the learning curve").
  The standard testbed (true values from N(0, 1)).
- "the parameter values are varied by factors of two and presented on a log scale", 1/128 to 4. Ranges as plotted:
  ε 1/128–1/4; α 1/32 to about 3 (the curve runs off the bottom of the axis between 2 and 4); c 1/16–4; Q_0 1/4–4.
- **Peaks read off the plot (approximate, ±0.02):** UCB ≈ 1.47 at c ≈ 1/2 to 1; optimistic greedy ≈ 1.44 at Q_0 = 1;
  gradient bandit ≈ 1.38 at α = 1/4; ε-greedy ≈ 1.31 at ε = 1/16. (Best possible is about 1.54; F2.8.)
- **Key sentences.** p. 42: "all the algorithms perform best at an intermediate value of their parameter, neither too
  large nor too small." p. 43: "All of these algorithms are fairly insensitive", performing well over about an order of
  magnitude. "Overall, on this problem, UCB seems to perform best."
- p. 43 also calls these simple methods "the state of the art" for use inside the full RL problem, in the authors'
  opinion, yet "far from a fully satisfactory solution" to exploration versus exploitation.
- The text does not say whether the gradient bandit in this figure used the baseline.
- Honest framing for the page: on this one testbed, well-tuned value-table rules (UCB, optimistic greedy) edged out the
  gradient bandit, all four were close at their best, and too big a parameter hurt every method.
- Confidence: high for setup and quotes; medium-high for values read off the plot.

**F7.6 What Sutton & Barto's bibliographic remarks say about gradient bandits and learning automata.** pp. 44–45
[PDF 66–67]; §1.7, p. 18 [PDF 40].
- **Correction to the brief's pointer:** the gradient-bandit remark is under **§2.8, pp. 44–45**, not §2.10. The §2.10
  remark (p. 45) covers Bellman, Gittins and Jones, information states and sample complexity; it says nothing about
  gradient bandits or learning automata.
- §2.8 remark, p. 44: gradient bandits are "a special case of the gradient-based reinforcement learning algorithms
  introduced by Williams (1992)", which later grew into actor–critic and policy-gradient methods. Their treatment was
  "influenced by" Balaraman Ravindran (personal communication). Further reading on the baseline: Greensmith, Bartlett
  and Baxter (2002, 2004) and Dick (2015). p. 45: "Early systematic studies of algorithms like this were done by Sutton
  (1984)."
- p. 45: "The term soft-max for the action selection rule (2.11) is due to Bridle (1990)." The rule "appears to have
  been first proposed by Luce (1959)."
- §2.1 and §2.2 remarks, p. 44: Narendra and Thathachar (1989) treat bandits "from the engineering perspective"; in
  psychology, bandits figure in statistical learning theory (Bush and Mosteller, 1955; Estes, 1950). Action-value
  methods for bandits were first proposed by Thathachar and Sastry (1985) and are "often called estimator algorithms
  in the learning automata literature."
- §1.7, p. 18: "Learning automata are simple, low-memory machines for improving the probability of reward" in bandit
  problems. They "originated with work in the 1960s" by the Russian mathematician and physicist M. L. Tsetlin and
  colleagues, "published posthumously in Tsetlin, 1973", and were developed in engineering (Narendra and Thathachar,
  1974, 1989). Stochastic learning automata are "methods for updating action probabilities on the basis of reward
  signals", and were "foreshadowed by earlier work in psychology" starting with Estes (1950) and developed by others
  (e.g., Bush and Mosteller, 1955; Sternberg, 1963).
- §15.10 remark, p. 418 [PDF 440]: Tsetlin's collection "was published as Tsetlin (1973) after his death in 1966."
- Confidence: high.

**F7.7 Other Sutton & Barto lines the toy can use (Chapter 13).**
- p. 322 [PDF 344]: they name the parameterization "soft-max in action preferences" (13.2), and say that to ensure
  exploration "we generally require that the policy never becomes deterministic".
- p. 323 [PDF 345]: if the optimal policy is deterministic, the optimal action's preference is "driven infinitely
  higher" than the others (if the parameterization permits). The preferences never settle; the odds keep sharpening.
- p. 328 [PDF 350]: ∇ln π is "the eligibility vector"; "This vector has been given several names and notations in the
  literature".
- p. 329 [PDF 351]: because REINFORCE's expected update follows the gradient, it improves "for sufficiently small α"
  and converges "to a local optimum" with decreasing step sizes, but "may be of high variance". On baselines: "In the
  bandit algorithms the baseline was just a number (the average of the rewards seen so far)"; in MDPs it should vary
  with the state.
- p. 338 [PDF 360]: the policy gradient theorem "was first obtained by Marbach and Tsitsiklis (1998, 2001) and then
  independently by Sutton et al. (2000)"; Sutton, McAllester, Singh and Mansour (2000) "introduced the term 'policy
  gradient methods.'" "The baseline was introduced in Williams's (1987, 1992) original work."
- Confidence: high.

**F7.8 Mei et al. (ICML 2023), "Stochastic Gradient Succeeds for Bandits".** Mei, J., Zhong, Z., Dai, B., Agarwal,
A., Szepesvári, C., & Schuurmans, D. *Proceedings of ICML 2023*, PMLR 202:24325–24360
(https://proceedings.mlr.press/v202/mei23a.html). Read in full as arXiv:2402.17235v1 (27 Feb 2024), which says it
"corrects a mistake in the proofs for Theorem 5.1" of the earlier version. Cite the arXiv version for the theorem.
- **Algorithm:** S&B §2.8 **without a baseline** ("Algorithm 1 Gradient bandit algorithm (without baselines)", p. 3:
  updates use the raw reward R_t). The baseline version is Algorithm 2 (Appendix B).
- **Assumptions:** rewards bounded, support in [−R_max, R_max] (negative values allowed; not only [0, 1]). Assumption
  2.1, "True mean reward has no ties" (all arm means distinct, stronger than a unique best arm); Remark 5.3 sketches why
  ties should not matter.
- **Step size:** a **small, problem-dependent constant**, η = Δ²/(40·K^{3/2}·R_max³), Δ the smallest gap between any two
  arm means (Lemma 4.6, p. 6). Theorems 5.1 and 5.5 rest on it.
- **Results:** Theorem 5.1 (p. 6): almost surely π_t(a*) → 1. Theorem 5.5 (p. 7): expected suboptimality at most C/t,
  regret at most min{√(2 R_max C T), C log T + 1}, but the constant "can be large, especially for a bad
  initialization." Theorem 5.6: some problems and starts keep the expected shortfall at 0.9Δ or more for a long stretch
  (plateaus).
- **Why it works, in plain words:** §4 is titled "Noise Vanishes Automatically": near a corner of the simplex the
  softmax Jacobian shrinks the noise along with the gradient. The abstract adds that the updates keep action
  probabilities from decaying faster than O(1/t), so every action is sampled infinitely often.
- **On S&B, p. 3:** S&B "assert" the algorithm has "robust convergence properties" toward stationary points "without
  rigorous justification". p. 2: stationary-point convergence is "an extremely weak guarantee" for bandits, since any
  deterministic policy has zero gradient.
- **On baselines, §6, p. 8:** an action-independent baseline adds no bias; its effect is a smaller effective reward
  range, so "without any baseline Algorithm 1 already achieves global convergence, while adding a baseline provides
  constant improvements." In their simulation (K = 10, η = 0.01, a deliberately bad start), "average reward baselines
  have worse performances", because the average sat near a wrong arm's reward; it "might not be a baseline that is
  universally beneficial".
- Confidence: high.

**F7.9 Mei et al. (NeurIPS 2024), "Small steps no more": any constant step size.** Mei, J., Dai, B., Agarwal, A.,
Vaswani, S., Raj, A., Szepesvári, C., & Schuurmans, D. *Advances in NeurIPS 37* (2024), doi:10.52202/079017-2371
(proceedings record,
https://proceedings.neurips.cc/paper_files/paper/2024/hash/8815c983a1f46b477fe4fbf7042a3ba3-Abstract-Conference.html).
Read in full as arXiv:2502.07141v1 (11 Feb 2025), marked as the NeurIPS 2024 paper.
- **Claim, abstract:** the algorithm "converges to a globally optimal policy almost surely using *any* constant
  learning rate." p. 1 restates it for every constant η > 0.
- **Algorithm and assumptions:** again "Gradient bandit algorithm (without baselines)" (Algorithm 1, p. 3), softmax,
  any start θ_1. Rewards bounded in [−R_max, R_max] (eq. 1). Assumption 1, no ties among true means (p. 4); "Removing
  Assumption 1 remains an open question", though they believe it is not needed. Theorem 1 (K = 2), Theorem 2 (any
  K ≥ 2), Theorem 3: an asymptotic O(ln T / T) rate for average suboptimality after some large time τ.
- **Why it cannot lock in, Lemma 2, p. 5:** it "does not keep sampling one action forever, no matter how large the
  constant learning rate is"; the (1 − π) factor slows commitment as a probability nears 1 (p. 6). By contrast (§3.1,
  p. 4), more aggressive methods (natural and normalized PG with on-policy sampling) can "commit to a sub-optimal arm",
  with a non-trivial probability of sampling one action forever.
- **The transient, their simulation (§4, pp. 8–9):** K = 4, true means (0.2, 0.05, −0.1, −0.4), Gaussian noise with sd
  0.1, θ_1 = 0, η ∈ {1, 10, 100, 1000}, 10 seeds each, 10⁶ steps. For η = 1 and 10 every seed converged. For η = 100 and
  1000, 1/10 and 3/10 of runs were still far from optimal after 10⁶ steps, near "sub-optimal corners of the simplex",
  and need "orders of magnitude more iterations". One η = 100 run was seen to "recover" after a long flat stretch.
  Larger η converges faster in the final stage but takes "far longer to enter this final stage".
- **Their own limitation, p. 10:** the result "does not shed light on the effect of different learning rates on the
  convergence."
- Note: the simulation's Gaussian rewards are unbounded, which the theorem does not cover; the authors put the chance
  of a reward outside [−1, 1] on the order of 10⁻⁹.
- Confidence: high.

**F7.10 Baudry et al. (NeurIPS 2025): eventually is not the same as cheaply.** Baudry, D., Johnson, E., Vary, S.,
Pike-Burke, C., & Rebeschini, P. "Does Stochastic Gradient really succeed for Bandits?" *NeurIPS 2025* (oral).
Proceedings record:
https://proceedings.neurips.cc/paper_files/paper/2025/hash/a4e683f0ce6b91e7fbdae9d32642d88f-Abstract-Conference.html .
Read in full as the accepted manuscript in Oxford's repository
(https://ora.ox.ac.uk/objects/uuid:370d51d5-40c3-4722-9ce0-be09b3d049b0 , CC BY).
- Same algorithm (S&B §2.8, no baseline, start θ = 0), rewards in [−1, 1], a unique best arm.
- **Abstract:** for two arms there is "a sharp threshold, scaling with the sub-optimality gap ∆": below it, logarithmic
  regret on every instance; above it, "polynomial regret on some instances". For K arms the step "must additionally
  scale inversely with K"; they conjecture the critical step is about 2Δ/K.
- **Mechanism, p. 3:** regret splits into a part that stays logarithmic for any step size and a "failure regret", runs
  where "the optimal arm remains persistently under-sampled up to horizon T". Regret across runs is "distinctly
  bimodal" (p. 9).
- **Numbers, Fig. 1** (two arms with ±1 rewards and, as I read their notation, means 0.1 and 0; 10⁴ runs; T = 2·10⁴):
  the share of runs doing worse than a uniformly random policy was 0.06% at η = Δ/2, 0.5% at Δ, 3.6% at 2Δ and 15.5% at
  5Δ. With K = 10, the failure mode held 30% of runs at η = 5Δ (p. 9).
- **Conclusion, p. 10:** larger steps "may enhance performance in favorable scenarios", but past the threshold they
  raise "the risk of failure".
- Confidence: high for what is stated (proofs not checked).

**F7.11 Chung, Thomas, Machado & Le Roux (ICML 2021): baselines change more than variance.** "Beyond Variance
Reduction: Understanding the True Impact of Baselines on Policy Optimization." *Proceedings of ICML 2021*, PMLR
139:1999–2009 (https://proceedings.mlr.press/v139/chung21a.html). Read: the PMLR paper in full; appendices in
arXiv:2008.13773v3.
- **Abstract:** "seemingly innocuous choices like the baseline can determine whether an algorithm converges."
- **Committal and non-committal, p. 2:** with equal variance, "the more negative baseline promotes committal behaviour
  where a policy quickly tends towards a deterministic one"; the more positive one gives "non-committal behaviour"
  that keeps entropy longer. Why (p. 3): when r − b is usually positive, each sampled action becomes more likely
  "regardless of their quality". A higher baseline "might slow down convergence but it also makes it harder for the
  agent to get stuck."
- **Natural policy gradient (NPG), where the baseline decides convergence.** Prop. 1 (p. 4): two arms with rewards 1
  and 0, fixed b < 0, fixed step α > 0: a positive probability of choosing the worse arm forever. Fig. 2 (NPG, b = −1,
  100 runs of 200 steps): 5%, 14% and 22% of runs went to the worse arm for α = 0.05, 0.1, 0.15; "Larger α's are more
  prone to getting stuck at a suboptimal solution". Theorem 1 (p. 5): a three-armed bandit where the
  minimum-variance baseline converges to a suboptimal policy with positive probability, while a larger-variance "gap
  baseline" (between the best and second-best rewards) converges with probability 1.
- **Vanilla policy gradient (the family S&B's rule belongs to).** In the two-arm example its variance stays bounded
  (p. 4). Appendix B.3 proves two-arm convergence to the optimal arm "regardless of the baseline" with Robbins–Monro
  step sizes (Prop. 4: Σα_t = ∞, Σα_t² < ∞). But with a negative baseline "the policy may still remain stuck near a
  suboptimal policy", and the rate "may be very slow" (p. 7). Appendix A.1 (three arms, rewards (1, 0.7, 0), α = 0.5):
  no theory says vanilla PG ends on a worse arm, yet with a committal baseline some runs had not reached the best arm in
  the time allowed.
- **What a good baseline does, p. 5:** it gives "positive effective returns to the good trajectories and negative
  effective returns to the others." The value function (the current policy's average reward) tends to be
  non-committal (p. 3).
- **For the toy's claim (a):** "same direction, less noise" is true of the *expected* update (S&B p. 40; Williams 1992)
  and incomplete about behavior within a finite number of tries. Where the baseline sits relative to the treats also
  sets how fast and how firmly she commits.
- Confidence: high.

**F7.12 Williams (1992) on where REINFORCE ends up.** Same paper as F4.1. §8.1 "Convergence properties", pp. 243–244
(p. 244 rendered), plus pp. 235 and 245.
- p. 243: the analysis does not predict "the asymptotic properties of REINFORCE algorithms"; one might expect
  convergence to a local maximum, "but there need be no such convergence." Analytical results "are not yet
  available".
- p. 243: Sutton (1984) compared single-unit algorithms including L_R-I and REINFORCE with reinforcement comparison,
  and the latter "was found to outperform all other algorithms investigated." Williams and Peng (1991) found such
  algorithms "tend to converge to local optima"; one variant "incorporated an entropy term in the reinforcement
  signal" (F7.13).
- p. 235: a Bernoulli unit with rewards of 0 and 1 "coincides with the 2-action version of the linear reward-inaction
  (L_R-I) stochastic learning automaton" (citing Narendra & Thathachar 1989, printed "Thathatchar").
- p. 244: L_R-I "is known to converge to a single deterministic choice of action with probability 1." Although "the
  expected motion is always in the direction of the best action", there is "always a nonzero probability of its
  converging to an inferior choice of action". His picture: a biased random walk with absorbing barriers.
- p. 244, his conjecture: depending on the baseline, such algorithms are more or less likely to reach a local maximum,
  with "some nonzero (but typically comfortably small) probability" of ending elsewhere.
- p. 245: for a Gaussian unit with nonnegative rewards and b = 0, the search width can shrink to zero before reaching a
  hilltop, "a generalization of the potential convergence to suboptimal performance" seen with L_R-I.
- Confidence: high.

**F7.13 Williams & Peng (1991): an entropy term to keep exploring.** Williams, R. J., & Peng, J. (1991). Function
optimization using connectionist reinforcement learning algorithms. *Connection Science* 3(3), 241–268.
doi:10.1080/09540099108946587 (Crossref confirms). Taylor & Francis refused automated access (403). Read instead: the
authors' preprint ("Appears in Connection Science, 3, pp. 241-268, 1991"), listed on Williams's Northeastern
publications page and retrieved from the Internet Archive's 2006 copy of his FTP file. Preprint pages differ from the
journal's, so cite by section.
- **Abstract:** a variant "called REINFORCE/MENT" is a "novel but principled approach" that "incorporates an entropy
  maximization strategy", and it did especially well on more hierarchically organized tasks.
- **§5.2 "REINFORCE/MENT Algorithms":** plain REINFORCE networks "always converge to a single choice of output", even
  when several outputs earn the same top reward, so they stay susceptible to "convergence to false optima". The
  entropy term is meant to "help keep the search alive".
- **Footnote 2:** "The suffix MENT stands for Maximization of ENTropy."
- In the associative case they want the network to find representations "without committing prematurely".
- Confidence: medium-high (the authors' own preprint, read in full; journal pages and final wording unseen).

**F7.14 Two ways to "nudge the odds", and what it means for the word "forever".** Synthesis of F7.9, F7.11 and F7.12.
Each piece is sourced; the comparison is mine.
- Nudging **softmax preferences** with the plain gradient (S&B §2.8): proved to reach the best arm eventually for any
  constant step (no baseline, bounded rewards, no ties; F7.9), but it can linger for a very long time (F7.9, F7.10).
- Nudging **probabilities directly**, as the linear reward-inaction automaton does: it settles on one action with
  probability 1 and has a nonzero chance of settling on a worse one (Williams p. 244). Natural-gradient updates with a
  committal baseline can also lock in forever with positive probability (Chung Prop. 1; Mei 2024 §3.1).
- So the page can say of the S&B rule "a big step can keep her on the wrong jar for all N of these tries", and keep
  "stuck for good" for the older or more aggressive rules.
- Confidence: high for each piece; the framing is mine.

**F7.15 The history drawer: learning automata, Bush & Mosteller, reinforcement comparison.**
- **Sutton (1984), the thesis.** Sutton, R. S. *Temporal Credit Assignment in Reinforcement Learning*. PhD thesis,
  University of Massachusetts, Amherst. Scan at http://incompleteideas.net/papers/Sutton-PhD-thesis.pdf (image only;
  pp. vii, viii, 14 and 15 rendered and read).
  - Contents (p. viii): Ch. II "Experiments with Nonassociative Tasks" includes "Reinforcement-Comparison Algorithms"
    (p. 14) and "Absolute Expediency of a Reinforcement-Comparison Algorithm" (p. 38).
  - p. 14: two research traditions study these problems: function optimization, and "learning automata theory (LAT)"
    (e.g., Narendra and Thathachar, 1974) together with "mathematical learning theory (MLT)" (e.g., Bush and Mosteller,
    1955). The LAT/MLT problem "has also been studied as the 'n-armed bandit problem'".
  - p. 15, the definition: it "may nevertheless be useful to compare the current reinforcement level with past
    reinforcement levels. Algorithms that do this are called *reinforcement-comparison algorithms*." He adds that
    almost all LAT and MLT work used algorithms that do not do this.
  - Abstract, p. vii: performance "can be substantially improved" through "mechanisms of reinforcement comparison and
    secondary reinforcement".
  - Williams (1992, p. 236) credits "reinforcement comparison (Sutton, 1984)"; S&B (p. 338) say the REINFORCE baseline
    was introduced in Williams's own work. So say Sutton "studied" or "described" reinforcement comparison.
  - How a toy may say it: "In his 1984 thesis Richard Sutton studied learners that compare each reward with the rewards
    they have been getting. He called it reinforcement comparison; today we call that number a baseline."
  - Confidence: high.
- **Learning automata.** S&B p. 18 is the readable account (F7.6). Narendra, K. S., & Thathachar, M. A. L. (1974).
  Learning automata—a survey. *IEEE Transactions on Systems, Man, and Cybernetics* SMC-4(4), 323–334.
  doi:10.1109/TSMC.1974.5408453 (Crossref confirms; IEEE Xplore returned an empty page, so the survey is unread). For
  Tsetlin, S&B cite the 1973 English collection, *Automaton Theory and Modeling of Biological Systems* (Academic
  Press). A 1961 Tsetlin paper in *Avtomatika i Telemekhanika* 22(10) ("Behavior of finite automata in random media";
  the English title varies) appears in Springer reference lists; page numbers unconfirmed, not read.
  - How a toy may say it: "In the 1960s the Russian scientist M. L. Tsetlin studied small machines that learn which
    action pays. Engineers later called them learning automata, and some of them simply adjust their odds after each
    reward." The linear reward-inaction rule is the classic example (Williams p. 235).
  - Confidence: high for S&B's account and the 1974 record; low-medium for the 1961 details.
- **Bush & Mosteller.** Bush, R. R., & Mosteller, F. (1951). A mathematical model for simple learning. *Psychological
  Review* 58(5), 313–323. doi:10.1037/h0054388 (Crossref confirms). S&B and Sutton cite their 1955 book, *Stochastic
  Models for Learning* (Wiley). **Not read** (no free copy found). That their models changed response probabilities
  trial by trial fits S&B p. 18 (they "foreshadowed" stochastic learning automata, which update action probabilities)
  and Sutton p. 14 (grouped with learning automata), but I could not check the 1951 equations.
  - Confidence: medium (record and secondary framing; primary unread).

**F7.16 Sutton, McAllester, Singh & Mansour (2000).** "Policy gradient methods for reinforcement learning with
function approximation." *Advances in NeurIPS 12*, pp. 1057–1063 (proceedings PDF read in full; the conference met in
1999, the volume is dated 2000).
- Abstract: the policy is "explicitly represented by its own function approximator" and moved along the gradient of
  expected reward; "Williams's REINFORCE method and actor-critic methods are examples of this approach." With an
  approximate action-value or advantage function they "prove for the first time" that a version of policy iteration
  with arbitrary differentiable function approximation converges "to a locally optimal policy."
- p. 1058: REINFORCE "learns much more slowly than RL methods using value functions".
- Credit (S&B p. 338; F7.7): Marbach and Tsitsiklis obtained the theorem first, Sutton et al. independently, and Sutton
  et al. named "policy gradient methods". Aggarwal Ch. 11 cites this paper.
- One line for the page: "In 2000 Sutton and colleagues showed how to follow this gradient when a learned function,
  not a table, holds the odds."
- Confidence: high.

**F7.17 AlphaGo (Silver et al., 2016): a policy network trained by REINFORCE with a baseline.** *Nature* 529(7587),
484–489. doi:10.1038/nature16961 (Crossref confirms). Read: DeepMind's hosted copy, with Methods.
- p. 485: the second training stage improves the policy network "by policy gradient reinforcement learning (RL)",
  citing refs. 25 (Williams 1992) and 26 (Sutton et al. 2000). The reward is +1 for a win and −1 for a loss, at game
  end. The RL policy network "won more than 80% of games" against the supervised one.
- Methods, "Policy network: reinforcement learning": updates "using the REINFORCE algorithm" with a baseline "for
  variance reduction"; the baseline was zero on the first pass and the value network on the second, which "provided a
  small performance boost".
- p. 486: in AlphaGo's search the supervised policy network "performed better" than the stronger RL one, presumably
  because humans pick "a diverse beam of promising moves" whereas RL "optimizes for the single best move". The RL
  network was used to derive the value function. A good echo of this toy's commitment theme.
- So: yes, it cites Williams (1992), as ref. 25. Aggarwal Ch. 11 cites this paper.
- Confidence: high.

**F7.18 PPO (Schulman et al., 2017).** Schulman, J., Wolski, F., Dhariwal, P., Radford, A., & Klimov, O. "Proximal
Policy Optimization Algorithms." arXiv:1707.06347 (read v2, 28 Aug 2017).
- Abstract: "We propose a new family of policy gradient methods for reinforcement learning".
- §2.1, p. 2: policy gradient methods compute an estimate of the policy gradient (the average of ∇log π(a_t|s_t) times
  an advantage estimate) and plug it "into a stochastic gradient ascent algorithm". Many steps on the same batch
  "often leads to destructively large policy updates"; PPO's clipped objective is its answer.
- p. 5: the objective can add "an entropy bonus to ensure sufficient exploration, as suggested in past work [Wil92;
  Mni+16]".
- Not in Aggarwal Ch. 11's reference list (TRPO 2015 and GAE 2016 are).
- Confidence: high.

**F7.19 InstructGPT (Ouyang et al., 2022): PPO on a bandit.** Ouyang, L., et al. (20 authors). "Training language
models to follow instructions with human feedback." arXiv:2203.02155 (read v1, 4 Mar 2022).
- Abstract: a supervised GPT-3 is further fine-tuned "using reinforcement learning from human feedback". p. 2: a reward
  model trained on labelers' rankings is the reward, and the model is fine-tuned "using the PPO algorithm (Schulman et
  al., 2017)".
- §3.5, p. 9: "The environment is a bandit environment which presents a random customer prompt"; each episode ends
  after one response. A per-token KL penalty toward the supervised model is added "to mitigate over-optimization of the
  reward model" (compare F5.12). Rewards were shifted so labeler demonstrations score 0 on average before RL.
- How a toy may say it: "When OpenAI tuned InstructGPT in 2022, each prompt and answer was one pull of a bandit, and a
  policy-gradient method (PPO) nudged the model's odds toward answers a learned judge scored higher."
- Not in Aggarwal Ch. 11's reference list.
- Confidence: high.

**F7.20 Names for the same idea.**
- **Likelihood ratio:** Aggarwal's §11.6.2 title. Glynn, P. W. (1990). Likelihood ratio gradient estimation for
  stochastic systems. *Communications of the ACM* 33(10), 75–84. doi:10.1145/84537.84552. Its abstract (held in the
  Crossref record): "the likelihood ratio method (also known as the efficient score method)", "previously described
  (in less general settings ...)" by others. So not "Glynn invented it". Aggarwal's own reference is the earlier
  overview, Glynn (1987), *Proceedings of the 1987 Winter Simulation Conference*, pp. 366–375,
  doi:10.1145/318371.318612 (Crossref record).
- **Score function:** the statistics name for ∇log p (Glynn's "efficient score"); Mei et al. (2023, p. 2) call the
  identity the "log trick".
- **REINFORCE:** Williams's name for updates α(r − b)·∂ln g/∂w (F4.1); he calls ∂ln g/∂w the "characteristic
  eligibility", and S&B call ∇ln π the "eligibility vector" (p. 328).
- **Gradient bandit:** S&B §2.8's name for the one-step case. Mei et al. (2024, p. 1): in a bandit, "the REINFORCE
  policy gradient method becomes equivalent to the stochastic gradient bandit algorithm".
- **Soft-max / Gibbs / Boltzmann:** S&B p. 37, exact: "soft-max distribution (i.e., Gibbs or Boltzmann distribution)";
  term from Bridle (1990), rule from Luce (1959) (p. 45); the logistic function when there are two actions (Ex. 2.9).
- Confidence: high (Glynn through his abstract; the CACM text itself not read).

**F7.21 What Aggarwal's Chapter 11 reference list includes, for these items.** Springer chapter page (77 references),
fetched with a cookie jar on 24 Dec 2026.
- Includes: Williams (1992); Sutton, McAllester, Singh & Mansour (2000); Glynn (1987, the WSC overview); Kakade, "A
  natural policy gradient" (2002); Peters & Schaal (2008); Schulman et al., TRPO (2015) and GAE (2016); Mnih et al.,
  asynchronous methods (2016); Silver et al. (2016, 2017, and the 2017 chess and shogi preprint).
- Does not include: PPO, Ouyang et al., Christiano et al., Mei et al., Chung et al., Baudry et al., Bush & Mosteller,
  Tsetlin, Narendra & Thathachar, or Williams & Peng. Those are this toy's sources, not the book's.
- Typo to avoid copying: the book's Kakade (2002) entry prints "pp. 1057–1063", which are Sutton et al.'s (2000)
  pages. Mei et al. (2024) cite Kakade's paper as pp. 1531–1538.
- Confidence: high for the list; Kakade's correct pages taken from Mei et al.'s reference list, not checked against
  NeurIPS.

**F7.22 Sutton & Barto §13.1, why keep odds at all (added by the 11.3 builder, read in the PDF on 24 Dec 2026).**
pp. 322–324 [PDF 344–346], text layer read; quotes checked word for word.
- p. 322: the soft-max policy "can approach a deterministic policy, whereas with ε-greedy action selection over action
  values there is always an ε probability of selecting a random action."
- p. 323: a second advantage is that it "enables the selection of actions with arbitrary probabilities"; the best
  approximate policy may be stochastic, "such as when bluffing in Poker". Example 13.1 (short corridor): the best
  probability of "right" is about 0.59.
- p. 324: "the policy may be a simpler function to approximate"; and §13.2 (p. 324): action probabilities "change
  smoothly", which is why "stronger convergence guarantees are available for policy-gradient methods".
- p. 322: policy-based methods "offer useful ways of dealing with continuous action spaces" (§13.7). The toy's
  steering-wheel example is its own illustration, not the book's.
- Confidence: high.

**F7.23 Williams (1992), two details the 11.3 page uses (added by the builder, read in the Springer PDF).**
- Byline, p. 229: "College of Computer Science, 161 CN, Northeastern University, 360 Huntington Ave., Boston, MA 02115".
- p. 236: reinforcement comparison (Sutton, 1984) fits REINFORCE "as long as the computation of r̄ is never based on the
  current value of y_i (or the current value of r)"; and "it is generally believed that the use of reinforcement
  comparison leads to algorithms having superior performance in general."
- The toy follows Sutton & Barto's start (R̄_1 = R_1): on the first dip only, the baseline is the current reward, which
  zeroes that one nudge. The page says so.
- Confidence: high.

**Spot-checks by the builder (24 Dec 2026).** Against the RLbook2020 PDF's text layer: p. 37 "soft-max distribution (i.e.,
Gibbs or Boltzmann distribution)", "up to but not including time t", "The non-selected actions move in the opposite
direction", "has absolutely no effect", "significantly degraded"; p. 39 "can be any scalar that does not depend on x";
p. 40 "did not require any properties of the reward baseline other than that it does not depend on the selected
action", "does not affect the expected update", "does affect the variance of the update"; p. 42 "at an intermediate
value of their parameter, neither too large nor too small"; p. 43 "Overall, on this problem, UCB seems to perform
best"; p. 323 "driven infinitely higher"; p. 328 "eligibility vector"; p. 338 Marbach and Tsitsiklis first. All matched.
Williams (1992) p. 234, the acronym, matched.

### Commonly misstated (11.3)

1. **"A big step makes her stuck on the wrong jar forever."** For S&B's softmax rule (no baseline, bounded rewards,
   distinct means), any constant step reaches the best jar eventually, with probability 1 (F7.9). Say "for a long
   time" or "for all N tries here". "Forever" fits only other rules: direct probability nudging, aggressive
   natural-gradient updates (F7.14).
2. **"It converges eventually, so big steps are fine."** Eventual convergence says nothing about cost. Big steps can
   leave the best arm under-sampled for a whole run, and above a gap-sized threshold regret can grow polynomially
   (F7.9's stuck seeds; F7.10).
3. **"The baseline only reduces noise."** It leaves the expected update unchanged (S&B p. 40), but its level also sets
   how committal the learner is, and for natural PG it can decide convergence (F7.11). The running-average baseline was
   even slower from a bad start in Mei et al.'s simulation (F7.8).
4. **"Sutton & Barto prove the gradient bandit finds the best arm."** They show the expected update equals the gradient
   and say this assures "robust convergence properties" (p. 40). Global convergence was first proved in 2023 (small
   steps) and 2024 (any constant step), for the no-baseline version (F7.8–F7.9).
5. **"Only the chosen jar's preference changes."** In (2.12) the other jars move the opposite way, by
   α(R_t − R̄_t)π_t(a) (F7.2).
6. **One practice for R̄_t.** The text says "up to but not including time t"; the chapter's experiments included R_t
   (footnote 1, p. 37).
7. **"The theorems cover the toy's rule, baseline and big step included."** The any-step theorem is stated for the
   no-baseline algorithm; the 2023 paper extends to baselines only with its small step. For a big step plus a
   running-average baseline I found no theorem (F7.8–F7.9).
8. **"A unique best jar is all the theorem needs."** Both Mei papers assume bounded rewards and no ties among any of the
   true means; they conjecture the no-ties condition can be dropped.
9. **"Larger steps learn faster."** Early on, yes: in Fig. 2.5 α = 0.4 leads until about step 200, then ends lower
   (≈ 74% vs ≈ 85% at step 1000). Fig. 2.6 shows every method doing best at a middle setting (F7.4–F7.5).
10. **"Gradient bandits beat value-table methods"**, or the reverse, in general. On S&B's 10-armed testbed UCB "seems to
    perform best", optimistic greedy was close, the gradient bandit next, and all were fairly insensitive (F7.5). One
    testbed, 1000 steps.
11. **"Williams proved REINFORCE converges to the best answer."** He wrote "there need be no such convergence" (p. 243),
    and the 2-action L_R-I can converge to a worse action (p. 244).
12. **"Sutton et al. (2000) invented policy gradients / the policy gradient theorem."** REINFORCE is Williams (1987,
    1992). Marbach & Tsitsiklis obtained the theorem first, Sutton et al. independently, and Sutton et al. named
    "policy gradient methods" (S&B p. 338).
13. **"Sutton invented the baseline."** Sutton (1984) defined and studied "reinforcement-comparison algorithms";
    Williams (1992) built the baseline into REINFORCE. Use "described" or "studied".
14. **"AlphaGo searched with its RL policy network."** In search it used the supervised network, which "performed
    better"; the RL network (trained by REINFORCE with a baseline) went into the value function (F7.17).
15. **"InstructGPT used REINFORCE."** It used PPO, in what the paper calls "a bandit environment", with a KL penalty
    (F7.19).
16. **"Glynn invented the likelihood-ratio method."** He cites earlier, less general versions; and Aggarwal cites Glynn
    (1987), not (1990) (F7.20).
17. **The entropy bonus as PPO's idea.** PPO cites Williams (1992) and Mnih et al. (2016) for it; the REINFORCE/MENT
    entropy variant is Williams & Peng (1991) (F7.13, F7.18).
18. **Copying the book's Kakade (2002) page range** (F7.21).
19. **Citing "S&B's §2.10 bibliographic remark" for gradient bandits.** The remark is under §2.8, pp. 44–45 (F7.6).

### Could not verify (11.3)

- **Williams & Peng (1991), journal text.** Taylor & Francis returned 403; I read the authors' archived preprint, so
  the journal's pages and final wording are unseen (F7.13).
- **Bush & Mosteller (1951),** text and equations (APA; no free copy found). The probability-updating description
  rests on S&B and Sutton (F7.15).
- **Narendra & Thathachar (1974),** survey text: IEEE Xplore gave an empty page; only the Crossref record is confirmed.
- **Tsetlin (1961):** journal, volume 22 and issue 10 seen only in Springer reference lists; title translations vary;
  pages unconfirmed; not read.
- **Glynn (1990), full text** (ACM). Abstract read through its Crossref record.
- **Aggarwal §11.6.2 body:** whether it names REINFORCE, treats the bandit case or discusses baselines (as in F1.2).
- **Figure 2.5's run count** (not restated; 2000 assumed from the testbed). Values in F7.4–F7.5 were read by eye from
  the plots.
- **Whether Figure 2.6's gradient bandit used the baseline** (not stated in the text).
- **A big constant step with a running-average baseline:** no convergence theorem in the papers I read (F7.8–F7.10). A
  newer result may exist that I did not find.
- **The ICML 2023 printed version of Mei et al.:** I read the corrected arXiv version, which says it fixes a proof
  error in Theorem 5.1; I did not compare it with the PMLR PDF.
