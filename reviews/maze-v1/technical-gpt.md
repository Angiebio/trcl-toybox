# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The third challenge gives the wrong success criterion.**  
   “fewer than one square in two changes its favorite move per trip, over 20 trips.”  
   This means fewer than half the squares. The guide specifies fewer than **0.5 squares per trip**. One arrow changing every trip would satisfy the former and fail the latter. Check the tracker and correct both the challenge and tour.  
   **Rewrite:** “Over the last 20 trips, count fewer than 10 arrow changes altogether.”

2. **P1 — The learning-rate lesson misstates the algorithm.**  
   “At 1, I throw away everything I knew and keep only what happened last time, so on a slippery floor my arrows flip with every slide.”  
   Only one square–move estimate is replaced. Its replacement incorporates previously learned estimates from the landing square. A slide needn't change any arrow.  
   **Rewrite:** “At 1, I replace this move's guess with my latest reward plus my discounted best guess from where I landed. One surprising slide can change my favorite move.”

3. **P1 — The triangles are introduced as the wrong quantity.**  
   “how many treats Siggy expects that move to lead to”  
   Q-values estimate discounted reward, including penalties, assuming optimal subsequent choices. They don't predict the treats she will actually collect while exploring. This distinction underpins the entire off-policy lesson.  
   **Rewrite:** “Each triangle shows how many points Siggy thinks a move is worth if she makes the best choices afterward. Later points count less, and the vacuum costs points.”

4. **P1 — The route display promises more than it shows.**  
   “Her route now, if she stopped exploring: round in circles”  
   Initially all moves tie. `choose()` breaks ties randomly even at zero exploration. A missing favorite isn't a learned loop. On the mopped floor, the displayed route also ignores slips.  
   **Rewrite:** “No clear route yet. Some moves are tied.” Once established, use “Her planned route if she follows her favorites and never slips.” Give genuine loops a separate message.

5. **P2 — Seven open squares can never be visited.**  
   “Why do squares far from everything stay pale longest?”  
   The six bottom-row squares right of the treat and the square below the bowl are sealed behind walls and trip-ending rewards. Only 19 squares permit reachable decisions. Waiting longer won't illuminate the others.  
   **Rewrite:** “Which squares can Siggy never reach before a trip ends? Which reachable squares take longest to learn?” Crosshatch unreachable squares.

6. **P2 — The goal appears early, but the first instruction points to an invisible control.**  
   “Start by pressing Step.”  
   The learner is meant to teach Siggy a six-move route to the bowl through trial and error, and newcomers see the destination immediately but must scroll to discover the success criterion and Step button. The phone screenshot makes this particularly apparent.  
   **Rewrite:** “Can you teach Siggy to reach the bowl in six moves? Tap Start, then press Step to try one move.”

7. **P2 — The formula contradicts the 40-move cutoff.**  
   “When the trip ends there's no ‘later’, so the evidence is just r.”  
   The guide explicitly treats a nap as a timeout. `stepOnce()` removes the future term only at a reward square. This distinction matters in reinforcement learning.  
   **Rewrite:** “At the bowl, treat or vacuum, the update uses only the immediate reward. After 40 moves, we restart her but let her learn as though she could continue.”

8. **P2 — A blank triangle doesn't establish ignorance.**  
   “blank means 0, no idea yet.”  
   A tried move can legitimately retain an estimate of zero. Likewise, Siggy recognizes her current square and has four available actions from the outset.  
   **Rewrite:** “Blank means her current guess is zero. She may never have tried that move, or trying it hasn't changed her guess.” Consider marking untried moves separately.

9. **P2 — Finding the bowl and learning its route are conflated.**  
   “Exploring decided whether she ever found the bowl”  
   The reported experiments measure preferred routes. A kitten can visit the bowl without learning the intervening moves well enough to return. The numerical comparison also needs the actual dial settings.  
   **Rewrite:** “Check the Bowl counter. Has she ever reached it? Now check the arrows. Could she get back deliberately?” Report exploration rates and other fixed settings alongside the results.

10. **P2 — The patience exercise obscures two important qualifications.**  
    “below 0.75, a treat two moves away beats a bowl six moves away.”  
    At zero both returns are zero. The positive crossover is approximately 0.740083, making 0.75 the first winning hundredth. Changing patience also leaves old estimates intact until updated.  
    **Rewrite:** “On the dry floor, 0.01–0.74 favors the nearby treat. At 0.75 the bowl takes the lead. At zero they tie. Give her time to relearn after changing patience.”

11. **P2 — Backward learning sounds automatic.**  
    “Next time, the square before that one learns from it”  
    No update sweeps backward through previous moves. Siggy must revisit the preceding square and try the relevant action.  
    **Rewrite:** “Next time I try a move that lands me on that promising square, some of its good news reaches the move I just tried.”

12. **P2 — Discounting is confused with fear.**  
    “Make her terrified: patience 0.99 and the mopped floor.”  
    Patience changes the value of future consequences, including good ones. It doesn't change risk aversion or the vacuum penalty.  
    **Rewrite:** “Make Siggy very patient. Can a longer route be worth taking to avoid a costly slip?”

13. **P2 — The Atari account implies one trained network played all 49 games.**  
    “With the same network and settings for every game”  
    [Mnih et al.’s methods](https://web.stanford.edu/class/psych209/Readings/MnihEtAlHassibis15NatureControlDeepRL.pdf#page=6) specify separately trained networks. The performance comparison uses random play as its baseline.  
    **Rewrite:** “They trained a separate network for each game using the same design and settings. On 29 games it exceeded 75% on a scale where random play is 0% and the human tester is 100%.”

14. **P2 — The history claims excessive priority.**  
    “The first trial-and-error learners in a lab were cats.” “In 1911 he named the idea the Law of Effect”  
    Thorndike's [earlier chick experiments](https://psychclassics.yorku.ca/Thorndike/Animal/chap3.htm) complicate the first claim. [His 1907 text](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1901/jeab.1999.72-425#page=3) already uses the name.  
    **Rewrite:** “Thorndike's famous 1898 puzzle-box experiments helped establish trial-and-error learning. In 1911 he published an influential statement of his Law of Effect.”

15. **P3 — The family instruction is confusing and visually easy to miss.**  
    “Swap after each trip of a hundred.”  
    A trip lasts at most 40 moves. The small, faint instructions compete with the graph-paper background, especially on a phone.  
    **Rewrite:** “Take turns. One person sets the dials, the other predicts the route. Run 100 trips, then swap.” Use larger, darker text beside Fast-forward.