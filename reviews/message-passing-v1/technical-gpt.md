# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The tour confuses influence with contribution.** “After three rounds, whose starting opinion is the biggest part of my number? (I guessed mine.)” And “Pepper's start made up 25% of Siggy's number”. The code computes weights. Pepper has the largest weight (25.34%), but multiplying by the starting opinions gives Pepper 2.02722 and Siggy 2.02750. Siggy's guess is actually right!  
   **Rewrite:** “Whose starting opinion has the most influence on mine? If you raised just that cat’s starting opinion by 1, how much would mine rise?” Rename SHARE to WEIGHT and explain that contribution equals weight times starting opinion.

2. **P1 — The rings can contradict the calculation.** “The rings show whose starting opinions are inside my number right now.” The `heardFrom` function includes everyone within the specified distance, regardless of self-counting. With self-counting off, Siggy drops to zero after one news round. In the isolated Clove–Pip pair, each cat alternately depends entirely on itself or the other. Distance alone gives the wrong answer.  
   **Rewrite:** “News rings show who has ever heard. Opinion rings show whose starting numbers affect this cat now.” Compute the latter using positive `shares` with the active rule. Correct the `heardFrom` documentation accordingly.

3. **P1 — A limit on reach becomes a guarantee about all GNNs.** “A graph neural network does one round per layer, so a network with 3 layers hears from 3 friendships away, and no farther.” The guide even says “'Rounds are hops' is exact for any message passing.” This requires local, one-hop updates. Learned transformations can suppress information, and architectures can communicate more broadly. Even here, expansion stops when all reachable cats have heard. [Kipf & Welling](https://arxiv.org/pdf/1609.02907)  
   **Rewrite:** “In this toy, news crosses at most one friendship per round. With self-counting on, every cat within three friendships has heard after three rounds. Three layers that each listen only to immediate neighbors can draw on information from up to three friendships away.”

4. **P2 — One challenge implies a result the supplied numbers don't demonstrate.** “Which side settles faster, the five cats or the seven? Why might a long tail of friends slow things down?” After cutting Luna–Tofu, opinion set 1 gives a tie. Both groups first reach a spread below 0.1 at round 5 and below 0.01 at round 8. In news mode the seven start unanimously at zero.  
   **Rewrite:** “Cut Luna–Tofu. Give Siggy and Pip 10 each and everyone else 0. Which group first gets its spread below 0.1?” The answers are rounds 6 and 26.

5. **P2 — Disconnection doesn't guarantee disagreement.** “Cut just one friendship so the cats can never all agree”. Separate groups can have identical starting opinions or identical limiting averages. Players also need a measurable definition of settled.  
   **Rewrite:** “Start with Siggy’s news and leave self-counting on. Cut one friendship to make two groups that can’t exchange news. Run until each group’s spread is below 0.1.” Match the displayed threshold to the checker.

6. **P2 — Explain what 100 means before anyone presses a button.** “I just found out the treat drawer is open, so my number is 100 and everyone else's is 0.” Learners may interpret the fill as probability, confidence or a quantity being divided among recipients. After one round the numbers already sum to more than 100.  
   **Rewrite:** “100 is our marker for where the news starts. A positive number shows the news has reached you. Everyone reads the old numbers before anyone changes theirs. Siggy gets (100 + 0 + 0 + 0) ÷ 4 = 25. What will Pepper get?”

7. **P2 — Over-smoothing is defined too narrowly.** “Nobody's own view survives.” And “everyone the same” means “over-smoothing”. Every initial opinion still contributes to the limiting average. GNN representations can lose useful distinctions without becoming identical, including retaining degree-related differences. [Li et al.](https://arxiv.org/pdf/1801.07606) and [Oono & Suzuki](https://arxiv.org/pdf/1905.10947)  
   **Rewrite:** “Every opinion still helps shape the result, but soon you can barely tell the cats apart by their numbers. In a graph neural network, losing useful differences between nodes is called over-smoothing.”

8. **P2 — Correct two formulas in the science notes.** “Switch counting off and it's h ← D−1A h.” This is undefined for isolated cats, which the code explicitly handles. Also, “scales each friendship by the square root of both cats' friend counts” misses the reciprocal and added self-loops. [Kipf & Welling, Eq. 2](https://arxiv.org/pdf/1609.02907)  
   **Rewrite:** “Without self-counting, average over friends only. A cat with no friends keeps its number. Kipf and Welling give each connection a factor of \(1/\sqrt{(d_i+1)(d_j+1)}\), including self-connections.”

9. **P2 — Distinguish the demonstration from learning.** “Real networks hold many numbers per node and put a learned weight matrix and a bend (a nonlinearity) into every round.” These are common choices, not requirements. [Simplifying Graph Convolutional Networks](https://arxiv.org/pdf/1902.07153) provides a counterexample.  
   **Rewrite:** “Our cats follow a fixed averaging rule. Nothing is being trained. Many graph neural networks carry several numbers per node and learn how to transform and combine them to make useful predictions.”

10. **P2 — The instructions skip the answer.** “Press 10 rounds a few times and watch the spread (highest minus lowest). How many rounds until every cat is within 0.1 of every other?” The first crossing is round 25. Ten-round jumps conceal it.  
    **Rewrite:** “Press 10 rounds twice. Now press One round until the spread first falls below 0.1.” Display enough decimal places to distinguish rounds 24 and 25.

11. **P2 — Goal and first-screen ordering.** “Your goal: pass Siggy's news from cat to cat, one round at a time”. Newcomers see the goal of timing the spread to all 12 cats and beating that time early enough on both screens. On the phone, a long technical explanation pushes the entire playable map below the first screen.  
    **Rewrite:** “How many rounds until all 12 cats hear Siggy’s news? Can you beat that time?” Put Start and the two-player prompt immediately underneath. Move the neural-network explanation after the first experiment.

12. **P3 — Correct the historical analogy.** “a weighted average of other members' opinions”. [DeGroot’s original model](https://www.cse.cuhk.edu.hk/~cslui/CMSC5734/DeGroot-Reaching_a_concensus.pdf) allows members to retain weight on their own opinions, precisely the distinction the toy explores.  
    **Rewrite:** “Each committee member repeatedly takes a weighted average of the group’s opinions, which can include their own.”