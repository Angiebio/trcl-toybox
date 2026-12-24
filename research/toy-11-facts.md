# Toy 11 facts packet: reinforcement learning (bandits, Q-learning, policy gradients, reward problems)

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
the **printed page** first and the PDF page in brackets. The offset is not constant (22 in Ch. 2, 29 in Ch. 6, 30
in Chs. 13–14), so always cite the printed page.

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

**F3.3 Sutton & Barto's Q-learning box.** §6.5, p. 131 [PDF 160]; bibliographic remark p. 140 [PDF 169].
- Eq. (6.8): Q(S_t, A_t) ← Q(S_t, A_t) + α[R_{t+1} + γ max_a Q(S_{t+1}, a) − Q(S_t, A_t)]. The boxed algorithm
  ("Q-learning (off-policy TD control)") chooses actions ε-greedily from Q.
- They call it one of "the early breakthroughs in reinforcement learning". Convergence needs only that "all pairs
  continue to be updated" plus the usual step-size conditions.
- p. 140: Q-learning "was introduced by Watkins (1989), whose outline of a convergence proof was made rigorous by
  Watkins and Dayan (1992)." More general proofs: Jaakkola, Jordan & Singh (1994); Tsitsiklis (1994).
- Confidence: high.

**F3.4 Cliff walking (a maze example the toy can borrow).** Example 6.6, p. 132 [PDF 161].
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
- §14.3 "Instrumental Conditioning", p. 358 [PDF 388]: they describe the puzzle boxes and say essential features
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
- Sutton & Barto p. 329 [PDF 359]: a baseline "leaves the expected value of the update unchanged" but can change
  its variance a lot; same idea as the gradient-bandit baseline (F2.10).
- Confidence: high.

**F4.3 Sutton & Barto Chapter 13 (pages for the toy's "further reading").**
- §13.3 "REINFORCE: Monte Carlo Policy Gradient", pp. 326–328 [PDF 356–358]. Update (13.8):
  θ_{t+1} ≐ θ_t + α G_t ∇π(A_t|S_t, θ_t) / π(A_t|S_t, θ_t). Plain reading on p. 327: move the parameters to make
  the action taken more likely, in proportion to the return, and inversely to how likely the action already was.
  It uses whole-episode returns, so it is Monte Carlo and may have "high variance" (p. 329).
- §13.4 "REINFORCE with Baseline", p. 329 [PDF 359]. Update (13.11): replace G_t with G_t − b(S_t).
- Bibliographic remark, p. 338 [PDF 368]: "REINFORCE is due to Williams (1987, 1992)."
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
