# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The 40-move limit changes the answer.**  
   “Trips here end after 40 moves, so the forever is really ‘for the rest of the trip’”  
   Those are different optimization problems. At a step-closer hint of 0.5, walking straight to dinner earns 14. Moving seven steps closer, pacing for 16 pairs of moves, then eating on move 40 earns 22. Skipping dinner earns at most 11.5. Discounting preserves that ranking. The supplied `rewards.js` leaves the timeout update unspecified. Check `grid.js` and the answer key against [Pardo et al. (2018)](https://proceedings.mlr.press/v80/pardo18a.html).  
   **Rewrite**, if the learner retains the estimated future value at timeout, “We restart practice after 40 moves. Siggy still values rewards she could earn beyond that cutoff.” Otherwise include time remaining in her state and recompute the answers.

2. **P1 — The fair hint really does pay for loops.**  
   “A loop ends where it started, so it can't pay.”  
   At γ = 0.99 and h = 1, moving from one square away to two squares away pays −0.98. Returning pays +1.01. That loop earns +0.03, or +0.0199 discounted. The tour, code comments and AI helper all teach the wrong mechanism.  
   **Rewrite:** “A loop can earn a little. But every route from the door to dinner gets the same total discounted hint credit. Taking a detour makes the dinner prize worth less.”

3. **P1 — The theorem needs an endpoint condition.**  
   “Ng, Harada and Russell proved that a hint built from heights can't change which behavior is best.”  
   With a genuine deadline, the discounted hint sum contains a leftover term, γᵀΦ(final square). The bowl has zero height, but a timeout elsewhere doesn't. The general guarantee therefore needs qualification. See [Ng et al. (1999)](https://people.eecs.berkeley.edu/~russell/papers/icml99-shaping.pdf) and [Grześ (2017)](https://aamas.csc.liv.ac.uk/Proceedings/aamas2017/pdfs/p565.pdf).  
   **Rewrite:** “Use the learner’s discount factor in the height rule and give every true ending zero height. Then the hint preserves which choices are best.”

4. **P2 — Failure to learn can masquerade as specification gaming.**  
   “Without the step-closer hint, find a deal where her habit never reaches the bowl.”  
   A poorly trained treats-only kitten can also fail to reach the bowl. Thirty trips don't establish that she found a profitable shortcut. Even the untouched kitten appears to have a wall-pawing habit.  
   **Rewrite:** “Find another deal where repeating a move earns more than going to dinner. Which move keeps paying?” Make the tracker verify a profitable loophole, beyond checking for a failed route.

5. **P2 — The goal appears early, but the phone postpones its meaning.**  
   “Your goal: pay Siggy for the right thing” and “Start with Fast-forward.”  
   The learner should design a reward rule and test whether earning more points gets Siggy to the bowl, but newcomers see the abstract task before the concrete goal, and the phone initially offers only **Start**.  
   **Rewrite:** “Get Siggy to the bowl to eat. You choose how she earns points. Can she earn more by skipping dinner? Press Start.” Introduce *specification gaming* after the first surprise.

6. **P2 — Watching a habit still changes it.**  
   “Her habit: no exploring, so you see what she has learned to do.”  
   The guide says she continues learning. Her preferred moves can change during observation. At zero trips, the displayed wall-pawing reflects how tied scores are resolved.  
   **Rewrite:** “Explore sometimes / Always choose a top-rated move. Siggy keeps learning in both modes.” Initially display “All moves are tied. No habit learned yet.” Freeze updates if the intent is to demonstrate a fixed habit.

7. **P2 — The tour confounds changing rewards with previous training.**  
   “Choose the fair hint and fast-forward about 100 trips. Do I eat now? Then try the biggest hint, 3.”  
   The preceding steps change exploration and hint size. The page says switching deals preserves learning. Unless the tour automatically resets these settings, learners are testing several changes simultaneously.  
   **Rewrite:** “Select Learning, choose the fair hint at 1, press Replay, then Fast-forward 100 trips. Repeat at 3 with Replay.” Show the active settings whenever a tour step changes them automatically.

8. **P2 — The picture needs to distinguish three kinds of score.**  
   “triangles: how good each move looks to her”  
   A triangle represents an estimated discounted return, an individual move earns an immediate reward, and Fig. 2 reports accumulated trip pay. A move that costs points now can glow orange. The guide's color saturation at 20 also hides substantial differences.  
   **Rewrite:** “Each triangle estimates what Siggy could earn from this move and the best moves afterward. Later points count a little less. Darkest orange means 20 or more. The chart adds up points actually earned.”

9. **P2 — The speed comparison lacks reproducible settings.**  
   “Over 100 kittens it got her route to the bowl faster than treats only for 88 of them (a median of 5 trips against 26).”  
   Which hint size? Does success mean the first successful greedy route or a lasting habit? The supplied reward code cannot establish these results. Step 5 also names kitten 1 while the screenshot shows kitten 12.  
   **Rewrite:** “Using a fair hint of [tested size], 88 of 100 matched kittens first showed a route to dinner sooner. Median trips were 5 versus 26. A first successful route can still change.” Show the current kitten’s actual baseline.

10. **P2 — The textbook pointer is wrong.**  
    “Toy 11.4 · Aggarwal §11.10”  
    The [author’s second-edition contents](https://www.charuaggarwal.net/TOC-neuralii.pdf#page=18) identify §11.10 as the summary. The safety section is §11.9, as the lower notes correctly state.  
    **Rewrite:** “Toy 11.4 · Aggarwal §11.9 · Practical Challenges Associated with Safety.”

11. **P3 — The challenge hides its qualifying conditions.**  
    “The tracker under the room ticks each one.”  
    Step 6 omits the 30-trip minimum. The three tiny numbered circles give little help explaining why a plausible discovery hasn't counted.  
    **Rewrite:** “Choose a deal, press Replay, then train for at least 30 trips.” Put a live “18 of 30 trips” indicator beside the tracker and give each circle a short descriptive label.

12. **P3 — Identify the simulated robot.**  
    “DeepMind's blog describes a robot arm meant to stack a red block on a blue one”  
    Readers may picture a physical laboratory incident. The [original 2017 study](https://arxiv.org/abs/1704.03073) used simulation.  
    **Rewrite:** “In a simulation, a robot arm was supposed to stack a red block on a blue one. It earned the height reward by flipping the red block over.”