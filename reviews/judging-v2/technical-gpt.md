# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The explanation for an unchanged ROC area is wrong.**  
   “It never moved, because the slider keeps the cutoff between the same groups of cats.”  
   The selected cutoff determines one point on the curve. It cannot determine the area, which uses every cutoff. Three different mechanisms are being conflated.  
   **Rewrite:** “Moving the cutoff moves one dot along the curve. Changing the place keeps the score distribution within each group the same. The update keeps the ranking the same. That's why none of these moves changes the area.”

2. **P1 — The glossary gives NPV the wrong denominator.**  
   “cleared cats truly healthy”  
   The table already defines “cleared” as healthy cats correctly called fine. All 440 cleared cats are healthy by definition. NPV uses all 550 cats called fine, including the 110 missed cases. The same ambiguity appears in “the flagged, the cleared” in the formulas section.  
   **Rewrite:** “Of all cats called fine, how many really are healthy? 440 of 550, or 80%.” Reserve “cleared” for true negatives throughout.

3. **P1 — Calibration gets confused with crossing a threshold.**  
   “Does 0.9 mean 9 in 10?” and “of the cats scoring above 0.9, about 9 in 10 have it.”  
   No cat scores exactly 0.9. A calibrated model could give everyone above 0.9 a score of 0.99, in which case roughly 99% should be sick. The chart correctly computes a group average, but the lesson never explicitly compares it with the observed share.  
   **Rewrite:** “The 230 cats in the highest score group have an average score of 91.3%. How many are sick? 210 of 230, also 91.3%. Now try the cat show. Do those two numbers still match?”

4. **P2 — Tuning and independent evaluation need separating earlier.**  
   “The quick test is calibrated at Siggy's clinic because it was tuned there, and nowhere else”  
   Tuning somewhere doesn't guarantee calibration there. The synthetic example guarantees agreement by construction. The warning about fresh cases comes much later, despite generalization being the chapter's subject.  
   **Rewrite for Step 6:** “I built these scores from these very cats, so they match perfectly here. To find out whether they'd work tomorrow, we'd need new cats whose results we hadn't used.”

5. **P2 — A positive raw score doesn't establish that illness is likely.**  
   “below zero for unlikely cats, above zero for likely ones”  
   Positive means the model outputs above 0.5. At the cat show even the highest-scoring group has just 11 sick cats among 30. This distinction is central to the preceding lesson.  
   **Rewrite:** “A raw score above zero makes the test print a number above 0.5. That's what the test estimates. Whether it's right depends on how well its scores match the cats here.”

6. **P2 — The prevalence slider's special assumption is underspecified.**  
   “the slider changes only how many cats are sick, and every cat keeps its score”  
   Keeping individual scores fixed wouldn't guarantee constant sensitivity and specificity if different cats became sick. The code constructs new group counts using fixed proportions at every score level.  
   **Rewrite:** “Imagine bringing in a different crowd of 1,000 cats. We change how many are sick, but we keep exactly the same score pattern among sick cats and among healthy cats.”

7. **P2 — The helper guide makes an incorrect absolute claim.**  
   “PPV, NPV, accuracy and calibration change.”  
   At the 0.50 cutoff, sensitivity and specificity both equal 84%, so accuracy remains 84% at every prevalence. This is an especially useful discovery after Step 2.  
   **Rewrite:** “Predictive values and accuracy can change. Try the cutoff where sensitivity and specificity are equal. Can you explain why accuracy stays put there?”

8. **P2 — The tour silently discards the learner's discoveries.**  
   “At my clinic, 390 of the 450 flagged cats really have whisker wilt (86.7%).”  
   Having just solved Step 2, learners will have seen 420 of 500 flagged cats sick. Step 3 resets their cutoff without explaining the changed counts. Subsequent resets create similar confusion.  
   **Rewrite:** “Let's reset to the clinic's starting cutoff, 0.63. Now 390 of the 450 flagged cats are sick.” Display a brief reset notice whenever a preset changes.

9. **P2 — The third challenge requires an apparently unavailable place.**  
   “ONE TEST, TWO PLACES” and “Make a ‘test’ that flags every single cat as sick, yet scores 95% or more on accuracy.”  
   Neither named place permits this. The necessary third setting appears as an unexplained 95% endpoint, with the ward introduced only in “More to try.”  
   **Rewrite:** “Two places to compare, plus other crowds to invent.” Label the right endpoint “95% — the hospital ward.”

10. **P2 — The main picture can teach the wrong distance between scores.**  
    “one column per score, printed underneath.”  
    Columns are equally spaced even though 0.20 to 0.40 is a much larger jump than 0.909 to 0.917. The tiny labels make this particularly easy to miss.  
    **Rewrite:** “Each column is one score group. They're equally spaced so you can see the cats. The numbers themselves aren't equally spaced.” Enlarge the labels and highlight the two scores bordering the cutoff.

11. **P2 — A cited historian's name is incorrect.**  
    “Naomi Binney, Christopher Hyde and Patrick Bossuyt”  
    The [published paper](https://pubmed.ncbi.nlm.nih.gov/33721534/) credits Nicholas Binney. The error appears twice.  
    **Rewrite:** “Nicholas Binney, Christopher Hyde and Patrick M. Bossuyt.”

12. **P3 — The minimum-error solution omits a tie.**  
    “at 90% and up it's ‘flag every cat’.”  
    At 90%, the lowest group contains 18 sick and 18 healthy cats. Excluding that group also produces exactly 100 errors.  
    **Rewrite:** “At 90%, flagging every cat ties with leaving out the lowest group. At 95%, flagging every cat wins outright.”

13. **P3 — The goal is early enough, but the first action is buried.**  
    “Your goal: slide the cutoff on a vet's quick test for 1,000 cats”  
    A newcomer sees the goal immediately on both screens: adjust the cutoff, compare how often flagged cats really are sick in two populations, then solve three cases. On the phone, however, the vocabulary preview pushes Start almost entirely to the bottom.  
    **Rewrite:** “If your cat tests positive, how worried should you be? Try the same test at two places, then solve three cases.” Put Start immediately underneath and introduce the technical vocabulary during the tour.