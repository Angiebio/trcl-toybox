# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What's the goal?** You're supposed to move a slider on a pretend vet test for 1,000 cats to see how often a positive test actually means a cat is sick, comparing a vet clinic to a cat show (and if you're playing together, one person picks the spot and slider while the other guesses how many flagged cats are really sick).
2. **How sure are you (1–5)?** **3** — the "Your goal" part makes sense, and the "Playing together?" note is clear, but the paragraph right below it has a bunch of school/math words I don't really know ("confusion matrix", "ROC curve", "calibration"), so I'm not totally sure if it's going to be a fun game or a hard quiz.
3. **First thing I'd click or touch:** The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
You slide the cutoff on a pretend cat-sickness test and change how many cats are actually sick (like at a vet clinic vs. a cat show) to see how the test's numbers—especially how often a "sick" result is actually right—change, and then use what you learned to solve three puzzle cases.

**5. List every word or sentence that confused you, quoting it.**
* `"confusion matrix"`, `"sensitivity and specificity"`, `"predictive values"`, `"the ROC curve"`, `"calibration"` (all still feel like textbook math words, even after seeing the charts)
* `"Positive predictive value"` / `"Negative predictive value"` (I get "Flagged cats truly sick" right above it, so the big gray name underneath just feels like extra jargon)
* `"Sort the cats into bins by score, and check what share of each bin really has whisker wilt. The test was tuned here at my clinic, so every bin sits on the diagonal"` ("bins" and "sits on the diagonal" made me squint at Fig. 3 for a while)
* `"the base rate"`
* `"Area 0.885: a random sick cat outscores a random healthy one 88.5% of the time."` (Why does "area" mean that?)
* `"Turn on the overconfident update at the cat show. Which bin is furthest from the diagonal?"`
* `"The quick test is calibrated at Siggy's clinic because it was tuned there"` (and the whole `"The science below · optional"` section—words like `"Bayes' theorem"`, `"prior probability"`, `"posterior probabilities"`, `"Wilcoxon (Mann–Whitney) statistic"`, `"sigmoid"`, `"raw score"`, `"bias"`, `"recall"`, `"precision"`, `"Youden's index"`—I skipped almost all of that).

**6. In your own words, what did you learn?**
Even if a test is pretty good at telling sick cats from healthy cats, a "positive" result means way less when almost nobody is sick—at the cat show, most of the flagged cats are actually healthy false alarms. Also, a test that just says "every cat is fine" can still look 95% right overall if 95% of the cats really are healthy, which is super sneaky.

**7. What would make you give up and close the page?**
If I kept scrolling past the three cases and hit that giant wall of college-math text and code at the bottom, I'd think it turned into homework and close it. Also, on a tablet, having to scroll up and down between the sliders/charts and the "Crack all three cases" checklist at the bottom—especially if I'm not sure which slider to move for a case—would get annoying pretty fast.

**8. One change that would make the goal clearer.**
Put the **Crack all three cases** checklist right next to (or right under) the main cat-dots chart and sliders, or make each case a clickable button that jumps you straight into trying it, so you immediately see that the sliders are how you solve the puzzles instead of just reading a bunch of charts.
