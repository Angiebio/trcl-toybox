# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The score gives away the hidden answer.** “Only dipping in tells you how often.” The closed-lid screen shows “Missed treats”, and the code updates it after every dip. The moon jar is the only one that leaves the counter unchanged, even when empty. A learner can identify it in four dips without learning from rewards. Hide this counter until the lids are lifted.  
   **Rewrite:** “Missed treats — revealed when you lift the lids. Siggy gets to see only treats and empty dips.”

2. **P1 — Expected loss becomes an actual treat count.** “The chart counts missed treats: how many fewer treats a kitten got, on average, than if she'd known the best jar from the start.” The code sums differences in true probabilities, technically called pseudo-regret. The distinction matters precisely because learners can get lucky.  
   **Rewrite:** “Choosing heart instead of moon adds 0.15 missed treats, even if heart gives you a treat. That’s the difference between their chances, 75% and 60%. The chart averages these running totals across 200 kittens.”

3. **P1 — The UCB picture can teach the wrong mathematics.** “Press Play and watch the striped part of each bar, my bonus, shrink as I dip in.” After four initial dips, every bonus is 1.67. After the fifth, the chosen jar’s bonus falls to 1.27 while the others rise to 1.79. The probability-scale bars clip these values, making even the suggested tallest-stripes exercise unreliable. Show numerical bonuses and scores alongside the bars.  
   **Rewrite:** “My bonus shrinks when I try that jar and grows slowly while I leave it alone. My guess plus bonus is a score for choosing. It can go above 100%. Press Step and see which bonuses change.”

4. **P1 — The tour promises steadily improving performance.** “Being curious a quarter of the time costs me the same, dip after dip, forever” and “each stretch of dips costs it fewer missed treats than the stretch before.” Neither holds for individual stretches. [Auer et al., Theorem 1](https://link.springer.com/content/pdf/10.1023/A%3A1013689704352.pdf) bounds UCB1’s *expected cumulative* regret for fixed reward distributions.  
   **Rewrite:** “Curious keeps making random checks at the same rate. UCB1 tends to make fewer costly checks as it learns, though some stretches can still go badly. Compare the last 1,000 dips.”

5. **P2 — The goal and first action compete.** “Your goal: help Siggy find the best of four treat jars, without wasting too many dips on the others. Start by tapping a jar.” A newcomer sees the goal early enough on both screens, but the learning objective is to collect as many treats as possible over the whole run by balancing exploration with exploiting what already works. The phone shows no jars, and desktop shows an illustration first. Move Start directly beneath the goal.  
   **Rewrite:** “Can you help Siggy collect as many treats as possible in 100 dips? Press Start. After your first 20 dips, guess which jar gives treats most often.”

6. **P2 — Random choices and tie-breaking get confused.** “With the dial at 0 the curious rule flips no coin at all, so it is exactly greedy.” Both rules still use `pick` to break ties. Also, a random choice can select the current leader.  
   **Rewrite:** “Each rule tries all four jars once. Greedy then chooses the highest treat rate so far, breaking ties randomly. At zero curiosity, Curious does exactly that. At 0.25, one time in four she chooses randomly from all four jars, including the leader.”

7. **P2 — A favorite does not establish permanent learning.** “Greedy gets stuck” and “100% of its kittens ended up favoring the best jar.” The most-visited jar can differ from the current highest estimate or the last choice. The ten-kitten exercise also compares 100-dip runs with longer runs.  
   **Rewrite:** “After 100 dips, which jar did Siggy visit most? Was it really the best? Compare kittens after the same number of dips. A favorite can still change.”

8. **P2 — Two different tuning experiments get conflated.** “That matches this bench: a curiosity dial set well for one summer beat UCB1, and the same dial set for a short summer was worse over a long one.” The paper tested shrinking ε. The toy holds ε fixed within each run. Moreover, 0.04 clears both stated targets.  
   **Rewrite:** “In the paper, random checks became rarer during a run. Here the dial stays fixed. Can one setting beat both targets? Does it give the lowest total in both summers?”

9. **P2 — The explanation draws an inaccurate boundary around reinforcement learning.** “A bandit has no situations to read” and “Reinforcement learning proper adds situations”. [Contextual bandits](https://tor-lattimore.com/downloads/book/book.pdf#page=241) exist, and deep reinforcement learning can learn a policy directly.  
   **Rewrite:** “In this bandit, the jars’ chances stay fixed. Other bandits give you clues before each choice. In a maze, today’s move also changes where you can go next. A neural network can learn which moves to choose, how promising they are, or both.”

10. **P2 — The historical apparatus is wrong.** “A ‘two-armed bandit’ machine with a lever on each side” and “pulling the levers”. [Bush and Mosteller’s original 1953 account, p. 583](https://projecteuclid.org/journals/annals-of-mathematical-statistics/volume-24/issue-4/A-Stochastic-Model-with-Applications-to-Learning/10.1214/aoms/1177728914.pdf#page=25), specifies buttons.  
    **Rewrite:** “Five Harvard undergraduates pressed one of two buttons on a machine called the ‘two-armed bandit’. One button always paid a penny. The other never did.”

11. **P2 — The challenge leaves learners hunting for controls.** “Set the curiosity dial so 200 kittens miss fewer than 40 treats on average in 1,000 dips.” The dial appears disabled under the preceding UCB1 rule. The challenge instructions are also unusually small and faint. Use ordinary body-sized text.  
    **Rewrite:** “Choose Curious. Move the dial, select 1,000 dips, then press Run 200 kittens. Can you get average missed treats below 40?”

12. **P3 — The family game has only one contestant guessing.** “Lift the lids after 20 dips and see who was closer.” Only one person was asked to guess, and closeness between jar names is undefined.  
    **Rewrite:** “One person taps for 20 dips. On the count of three, both point to the jar you think is best. Lift the lids. Whose pick has the higher chance? Which dip changed your mind?”