# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I'm supposed to do:** I'm supposed to move a slider on a pretend vet test for 1,000 cats to see how often a positive test result actually means a cat is sick, comparing a vet clinic to a cat show.
2. **How sure I am (1–5):** **4**. The big "Your goal" sentence makes the cat-test part pretty clear, though the paragraph underneath with terms like "confusion matrix" and "ROC curve" makes me a little nervous that there's going to be a lot of math.
3. **First thing I'd click:** The orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
To learn how to judge whether a medical test is actually useful by playing with the cutoff and seeing how the test's results change when the illness is common (at Siggy's clinic) versus rare (at the cat show), and then solving the three little "cases" at the end.

5. **List every word or sentence that confused you, quoting it.**
- `"confusion matrix"` / `"confusion matrix (a 2 × 2 table)"` — I know what a table is, but "confusion matrix" sounds like a scary math thing.
- `"ROC curve"` / `"Fig. 2. Every cutoff at once (an ROC curve)."` / `"area 0.885"` / `"AUC, the c-statistic"` — I don't know what ROC or AUC stand for, and looking at Fig. 2, I wasn't sure what I was supposed to do with the orange dot or why "area 0.885" matters.
- `"calibration"` / `"Sort the cats into bins by score, and check what share of each bin really has whisker wilt."` / `"One dot per score bin, against the diagonal of honest scores."` — "Bins" and "diagonal of honest scores" took me a second to picture; it felt like statistics jargon.
- `"the base rate"` / `"prevalence, base rate, prior probability"` — In nursing we hear "prevalence," so "base rate" and "prior probability" threw me off.
- `"Turn on the overconfident update at the cat show. Which bin is furthest from the diagonal?"` — I didn't know what an "overconfident update" was or where to turn it on.
- `"sigmoid"` / `"the sigmoid of a raw score r, the log of how much more common that level is among sick cats than healthy ones"` — Total math/CS blackout here.
- `"Wilcoxon (Mann–Whitney) statistic"` and `"Youden's index"` — Sounds like heavy stats class stuff.
- `"The tour is practice; cases count from its last step on, or in free play, and stay ticked once cracked."` — I wasn't sure if I was supposed to finish the 8-step tour first or if I could just start trying the three cases right away.

6. **In your own words, what did you learn?**
I learned that a test's "accuracy" can be super misleading—if almost nobody has the illness (like at the cat show), a lazy test that just says "healthy" for everyone can still look 95% accurate! Also, a positive test result doesn't mean the same thing everywhere: at the clinic where lots of cats are sick, a positive result usually means the cat really is sick, but at the cat show where almost no cats are sick, most positive results are actually false alarms.

7. **What would make you give up and close the page?**
If I accidentally scrolled down into `"The science below"` or `"Peek at the code"` and saw all the formulas (`PPV = sens × prev ÷ [sens × prev + (1 − spec) × (1 − prev)]`), `log(p ÷ (1 − p))`, and JavaScript code—I'd assume the page is way over my head and close it, even though it says "optional." Also, on Step 6, having three different charts on screen at once (the cat dots, the ROC curve, and the calibration chart) starts to feel overwhelming.

8. **One change that would make the goal clearer.**
Put a short, plain-English checklist right at the top (or right after **Start**) that says: *"1. Walk through the 8-step tour to see how the numbers work. 2. Crack the 3 cases below."*—so I know from the beginning that the tour and the 3 cases are the actual activity, and the charts/math at the bottom are just extra reading.
