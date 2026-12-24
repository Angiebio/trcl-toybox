# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The first instruction can make the tour impossible to finish.**  
   “Then tap an empty spot to add a toy of your own.”  
   A toy halfway between the sock and vacuum makes separation impossible. Step 5 subsequently asks the learner to wait for convergence. Even harmless additions can change the expected 14 nudges.  
   **Rewrite:** “Find the mouse and the big dog. Which one wiggles more? Leave the points where they are for now. You'll get to add your own soon.”

2. **P1 — The squeeze challenge measures something different from what it teaches.**  
   “Squeeze the gap until I need twice as many nudges.”  
   Running the supplied code with an additional toy at (0.85, 0.36) takes 35 nudges. That point is exactly halfway between two existing toys, so the maximum separating margin is unchanged. The challenge rewards a narrower gap without establishing one.  
   **Rewrite:** “Double my training work. Can you arrange the points so I need at least 28 nudges, even though a straight line still works?” Rename the readout “Nudges from my first guess.”

3. **P1 — A nudge guarantees an improved score for that example, but little else.**  
   “A wrong toy always pulls the line toward itself.”  
   The first mouse update actually leaves the boundary farther from the mouse, having overshot it. On the fourth update, the mouse's score improves from −0.8712 to −0.0086, remains wrong, and total mistakes increase from five to six.  
   **Rewrite:** “A missed toy gets a higher score. A missed not-toy gets a lower one. Will that be enough to fix the mistake? Could another point turn wrong?”

4. **P1 — The explanation of exact separability testing is incomplete.**  
   “An optimal line can always be slid and turned until it touches two of the points” and “that check is exact.”  
   A line through two points makes both ties under this toy's rule. Even two differently labeled points demonstrate why checking those lines alone is insufficient. The supplied code omits the checker. Verify its handling of rotations, offsets, coincident points and collinear points.  
   **Rewrite:** “Imagine stretching a rubber band around each group of point centers. A straight line can separate them exactly when the two enclosed regions neither touch nor overlap.” [Geometric justification](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=438)

5. **P2 — Explain prediction before explaining learning.**  
   “How hard wiggling pulls me toward ‘toy’, how hard size does, and my mood.”  
   Learners encounter the update before understanding negative weights, bias or the score. The visible axes also omit the numerical scale needed to follow the arithmetic.  
   **Rewrite:** “I see two numbers from 0 to 1. I multiply each by its pull and add my mood to get a score. A negative pull works against ‘toy’. My mood adds the same amount to every score. The score decides which side you're on. It isn't a probability.”

6. **P2 — The opening mistake count contradicts the explanation.**  
   “That's exactly backwards” and “on the wrong side”.  
   Two starting points are correctly classified. Eight are on the wrong side and one sits exactly on the boundary. The screenshot visibly rings that boundary point.  
   **Rewrite:** “My first guess gets nine of eleven wrong. Eight are on the wrong side. One sits right on the line, and I count a tie as a mistake too.”

7. **P2 — Three rounds cannot establish impossibility.**  
   “Then let her train for 3 rounds. Watch her never settle.”  
   The separable starting map itself takes seven rounds. A learner could reasonably conclude that slow learning means impossible learning.  
   **Rewrite:** “Put a toy inside the triangle formed by the sock, vacuum and dog. Can you draw a straight line that keeps all three corners together and the toy apart? Watch three rounds to see what happens.”

8. **P2 — Some failures survive every possible bend.**  
   “Getting past it takes a bend” and “Put a toy and a not-toy on exactly the same spot.”  
   Identical inputs with conflicting labels defeat every deterministic classifier using those inputs, including multilayer networks.  
   **Rewrite:** “Sometimes a curved boundary can help. But if two things look identical on our map and have different answers, we'll need another clue or a correction to the labels.”

9. **P2 — The two update formulas differ at zero.**  
   “One common version uses (y − ŷ) in place of y” and “the same rule, scaled.”  
   With binary predictions, a tie must favor one class, which then receives no correction. With ŷ = 0, the difference is ±1 instead of ±2.  
   **Rewrite:** “Away from ties, these formulas agree after adjusting the learning rate. At zero, conventions differ. Siggy always updates on a tie.”

10. **P2 — The displayed code needs its actual settings.**  
    “0.5 is her nudge size.” The functions default to `rate = 1`.  
    Using that default with the stated starting line produces eight nudges over five rounds. The advertised 14 over seven requires an explicit rate and enabled bias.  
    **Rewrite:** “This toy starts with `line = {w: [0, 1], b: -0.5, bias: true}` and calls `pass(line, points, 0.5)` each round.”

11. **P2 — Distinguish the theorem's margin from the visible gap.**  
    “γ is the widest gap any line can leave.”  
    The bound uses the minimum signed score normalized by the length of the augmented weight vector, including bias. The usual [hard-margin SVM](https://www.cs.cornell.edu/courses/cs4780/2018fa/lectures/lecturenote09.html) measures distance using the feature weights alone. The quoted zero-start bound also needs distinguishing from Siggy's nonzero start.  
    **Rewrite:** “The proof measures clearance in a space with an extra input fixed at 1. Its zero-start bound illustrates why narrow margins can make learning harder. Siggy starts elsewhere.”

12. **P2 — The goal is only partly visible early enough.**  
    “Your goal: train Siggy's line to sort the toys from the not-toys, one mistake at a time, then find the toy that breaks it.”  
    Learners should train a separator, double its training work while keeping separation possible, then make separation impossible, but newcomers see only the first and last goals before Start on both desktop and phone.  
    **Rewrite:** “Teach Siggy to sort the toys. Make her work twice as hard. Then find a puzzle no straight line can solve.”

13. **P2 — The family activity directs people to a missing control.**  
    “The other moves the slider.”  
    Neither screenshot nor the control list contains a slider. The keyboard instructions also mention an unexplained “hand line”.  
    **Rewrite:** “Playing together? One of you predicts whether the mouse will still have a ring after the first nudge. The other presses Step. Then swap jobs.” Remove the unrelated keyboard instructions.

14. **P3 — Put the challenge feedback beside the action.**  
    “Watch the number under my pulls.”  
    In the mid-tour screenshot that number is cut off below the screen, while three other counters compete for attention. Dragging and scrolling together will be especially awkward on phones.  
    **Rewrite:** Place “From Reset · 14 nudges · Target 28” directly beneath the map during Step 6.