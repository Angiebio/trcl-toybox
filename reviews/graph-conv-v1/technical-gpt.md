# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The averaging demonstration teaches incorrect mathematics.**  
   “Keep going and every score drifts toward the same weighted average.”  
   With both displayed weights at 1, the update adds the old score to the neighbors’ average. The largest absolute score reaches approximately 8.8 × 10²¹ by round 80. Only the rescaled scores converge.  
   **Fix:** Set both weights to 0.5 for Step 6. This preserves every guess and makes the convergence claim true. Rewrite as “Each round, move halfway toward your friends’ average. Eventually everyone’s scores become so alike that the clues stop helping us tell the clubs apart.”

2. **P1 — The explanation of what averaging does is wrong.**  
   “Each of Mr. Hi's 16 friends still hears him at full strength.”  
   At the default weights, member 12 receives his entire score, member 2 receives one-ninth, and member 3 receives one-tenth. This distinction is central to the lesson.  
   **Rewrite:** “Averaging divides each message by how many friends the listener has. It makes no extra adjustment for how popular the speaker is.”

3. **P1 — One published challenge result contradicts the JavaScript.**  
   “the GCN reached 30 at rounds 4, 5, 6.”  
   Running the supplied code and friendships with members 1 and 25 revealed gives 30, 30 and **29** respectively. At round 6, member 34 changes to an incorrect positive guess. The AI guide repeats the error.  
   **Rewrite:** “The GCN reached 30 in rounds 4 and 5, then slipped to 29 in round 6.”

4. **P1 — Reaching someone and making a guess are conflated.**  
   “every member is within two friendships of Mr. Hi or John A., so everyone has a guess.”  
   Distance establishes possible influence. Opposing messages can cancel. With members 1 and 10 revealed and default addition, everyone is within two friendships, yet member 29 ties at round 2. A zero friends’ weight also blocks transmission entirely.  
   **Rewrite:** “By round 2, everyone is close enough to hear a clue. With these two leaders and this rule, everyone also gets a guess. Sometimes messages cancel.”

5. **P2 — The learner can mistake propagation for training.**  
   “the two clues” / “labeled nodes (semi-supervised learning)”  
   The labels here become starting inputs. In the [original GCN classifier](https://arxiv.org/pdf/1609.02907), known labels supervise weight learning. Here nothing learns, and even revealed members’ scores can change sign. Explain this before the first round.  
   **Rewrite:** “The two clues give us starting scores. Everyone updates together using the previous round’s scores, even the two people we revealed. You choose the weights yourself. A trained network learns its weights from examples.”

6. **P2 — The colors invite a probability interpretation.**  
   “purple: Mr. Hi's club” / “orange: the officers' club”  
   The visible legend omits what shading means. A darker circle can be confidently misread as a more reliable prediction. The code also treats sufficiently small nonzero scores as ties.  
   **Rewrite:** “Positive scores guess purple, negative scores guess orange. Darker means a larger score magnitude compared with this round’s largest. These scores aren't probabilities. Zero or extremely small scores give no guess.”

7. **P2 — The GCN dial has an overlooked exception.**  
   “With one number and one weight, a GCN's weight can only stretch every score, so here it never changes a guess.”  
   The slider includes zero. At zero, every score becomes zero after one round. The invariance also depends on this toy’s linear update and relative tie threshold.  
   **Rewrite:** “Any positive setting gives the same guesses here. Try zero. Why do all the guesses disappear?”

8. **P2 — The comparison overstates what the experiment establishes.**  
   “the GCN did better than both adding up and averaging for 112 pairs, tied for 112 and did worse for 65.”  
   My enumeration reproduces those counts against the better alternative. GCN loses to *both* alternatives in only 16 cases. Moreover, selecting settings using the answers measures puzzle performance, not accuracy on unseen cases.  
   **Rewrite:** “For each pair, we found each rule’s best score using the known answers. Against the better of the other two rules, GCN won 112 times, tied 112 and lost 65.”

9. **P2 — The historical population is misleading.**  
   “Zachary's karate club, 34 members and 78 friendships”  
   [Zachary’s original paper](https://doi.org/10.1086/jar.33.4.3629752), p. 458, describes approximately 60 members. He excluded 26 without outside connections. Most joined neither resulting club. This is an unusually accessible lesson about whose data gets included. Also, membership on the officers’ side doesn't make someone an officer.  
   **Rewrite:** “Zachary mapped 34 members who socialized outside club activities. About 26 others had no such connections and were left off this map.”

10. **P2 — The sum-aggregation claim needs its mathematical qualification.**  
    “sum captures the full multiset”  
    [Xu et al., Lemma 5](https://arxiv.org/pdf/1810.00826), require a suitable encoding before summation. Plain addition here cannot distinguish scores {+1, −1} from {0, 0}.  
    **Rewrite:** “Adding can preserve differences that averaging loses, such as how many friends gave the same score. Ordinary addition can still lose information.”

11. **P2 — The tour misses its best hands-on comparison.**  
    “Tap member 12, whose only friend is Mr. Hi.”  
    For member 12, addition and averaging give identical friend contributions. Member 32 makes all three rules easier to understand because both clues reach the same listener.  
    **Rewrite:** “Tap member 32. Mr. Hi says +1 and member 25 says −1. Why do they cancel with addition and averaging? Switch to GCN. Whose message now counts more?”

12. **P2 — The instructions skip the event learners are asked to find.**  
    “Press 10 rounds until round 80, watching the count of right guesses. When does it start to slip?”  
    Ten-round jumps conceal the first decline at round 13. The tour also resets each step without explaining that in its spoken instructions.  
    **Rewrite:** “We’re starting again at round 0. Jump to round 10, then advance one round at a time until the count drops. Now jump ahead to see where it ends up.”

13. **P2 — The goal is early enough, but the first action is underspecified.**  
    “Your goal: reveal which club just two members of a real karate club joined, and let their friendships guess the other 32: get as many right as you can.”  
    The learner should choose two clues and adjust how friendships count to maximize correct guesses among the other 32, and newcomers see that target early enough on both screens. On the phone, terminology consumes most of the space before play. Move the technical introduction below Start.  
    **Rewrite:** “A karate club split in two. Can you work out who went where using just two clues? Choose how much friends count and when to stop. Playing together? Predict your score before running two rounds.”