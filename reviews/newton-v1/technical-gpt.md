# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Newton guesses locally.** “With the slope and the curve together, I can guess the shape of the whole bowl and jump straight to its bottom.” The soft valley is itself strictly convex and bowl-shaped, yet Newton can diverge. What makes the kittens’ hill special is its constant curvature.  
   **Rewrite:** “I sketch the ground near my paws and jump to where my sketch goes flat. On this particular hill, my sketch matches the ground everywhere. That’s why one leap works.”

2. **P1 — A saddle isn't a dome.** “a green band marks where the ground curves like a dome.” “it can't tell a bottom from a pass.” The double dip curves upward horizontally and downward vertically throughout the band. The Hessian actually reveals the distinction. Plain Newton ignores it when choosing its destination.  
   **Rewrite:** “At the pass, walking left or right takes you uphill, but walking up or down the map takes you downhill. The curve tells Siggy this. Her usual jumping rule doesn't check whether the landing is a bottom.”

3. **P1 — The gradient points the other way.** “is not attracted to saddle points unless the gradient points toward them,” faithfully quotes [Goodfellow et al.](https://www.deeplearningbook.org/contents/numerical.html), but the accompanying explanation reverses the sign. On the middle line, the gradient is \((2x,0)\), pointing away from the pass. GD follows its negative.  
   **Rewrite:** “Exactly on the middle line, the downhill direction points straight toward the pass. GD has no sideways push to take it into either dip.”

4. **P1 — The saddle-free switch cannot escape an exact saddle.** “It heads downhill from a pass” and “the step always heads downhill.” At the pass the gradient is zero, so the switch does nothing. Elsewhere it gives a downhill direction, but the full leap can increase loss. From \((0,0.5)\) it lands at \((0,2)\), raising loss from 0.5625 to 9. [Dauphin et al.](https://arxiv.org/pdf/1406.2572) also used damping in their experiments.  
   **Rewrite:** “Near the pass, the switch can point me downhill toward a dip. Exactly on the pass I still have no push, and a long leap can still land uphill.”

5. **P1 — The soft-valley inequality fails for negative starts.** “That lands closer to the middle only when sinh(2x) < 4x”. The stated inequality assumes positive \(x\). Furthermore, even successful leaps cross the middle. Starting at 1 lands near −0.813.  
   **Rewrite:** “For a nonzero start, the next landing is closer when \(\sinh(2|x|)<4|x|\), or \(|x|<1.088659\ldots\). At the boundary Siggy bounces between two spots. Beyond it, each bounce carries her farther away.”

6. **P1 — The solver can divide by zero.** “const det = a * c - b * b;” At the double dip’s band edges, \(y=\pm1/\sqrt3\), the Hessian is singular. Taking absolute eigenvalues leaves zero unchanged. The supplied solver can produce `NaN` and `Infinity`.  
   **Fix:** Guard singular and numerically unreliable solves before division, distinguish them from genuine overshoots, and display “The ground has zero bend in one direction here. I can't calculate a unique leap. Try a nearby start.”

7. **P2 — The goal is incomplete on first encounter.** “Your goal: race two Siggies down a hill” introduces the race early enough, but the fourth task is missing from the phone’s opening screen. “A walk with the dial on a size” also conflicts with the drag-only instructions.  
   **Rewrite above Start:** “Collect four field notes by choosing starts where Newton wins in one leap, gets stuck at a pass or flies off the map, then turn the dial until the curve needs more than one terabyte.” Award the last note directly on dial adjustment.

8. **P2 — Explain the map before asking anyone to walk.** “Remember my kittens' hill from Toy 2.3?” assumes prior play. Newcomers must distinguish the slope of a kitten’s growth line from the slope of the error landscape. The overlapping walkers also obscure their identities.  
   **Rewrite:** “Each spot is one guess about kitten growth. Left–right sets starting weight. Up–down sets weekly gain. Darker spots mean bigger prediction errors. The cushion marks the best guess. Both walkers start together.” Introduce GD as gradient descent here.

9. **P2 — Define what counts as arriving.** “GD slides down into a dip, step 5.” After five updates, GD is approximately \((0.131,0.982)\), still short of \((0,1)\). The guide’s separate stopping threshold makes “home” ambiguous. Counting steps also obscures their very different computational costs.  
   **Rewrite:** “From this paw print, GD enters the orange target on step 5. We count that as home. We're counting moves, and some moves cost much more work than others.”

10. **P2 — The helper hint can prevent earning a note.** “start in the middle of the shaded band” includes the exact middle line, where GD also approaches the pass. That fails the Wrong way challenge.  
    **Rewrite:** “Start a little above or below the middle line, around setting 2 = 0.25. Save the exact middle line for a separate experiment.” Provide a snap-to-middle control for that experiment.

11. **P2 — Separate the dial’s estimates from mathematical requirements.** “Newton has to solve with all of them, at every step.” “8 multiplications”. Dense storage and cubic work describe a conventional direct implementation. The displayed solver itself uses six multiplications and two divisions. [Hessian-vector products](https://ieeexplore.ieee.org/abstract/document/6796137) can avoid building the table.  
    **Rewrite:** “Imagine storing the whole table and solving the equations directly. Doubling the settings takes four times the storage and roughly eight times the solving work.” Label the work column “rough work estimate.”

12. **P2 — The storage threshold is between dial positions.** “The first size whose curve exceeds 1 TB: 1 million.” At four bytes per entry, 500,000 settings fill exactly one decimal terabyte.  
    **Rewrite:** “500,001 settings would exceed one terabyte. One million is the first choice on this dial that goes over.”

13. **P3 — Let families predict before revealing the result.** “GD slides down into a dip, step 5. I head straight for the pass and stop there.” This gives away the outcome before the shared guessing game begins.  
    **Rewrite:** “Two dips, one pass. Point to where you think each walker will finish. Will we choose the same dip?” Reveal the explanation after Walk.