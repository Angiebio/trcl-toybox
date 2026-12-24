# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to adjust a cutoff on a vet's test for 1,000 cats to see how often a positive test result actually means a cat is sick at two different places (a clinic and a cat show), and then solve three practice cases.
2. **How sure I am:** **4** out of 5 — the big "Your goal:" paragraph spells it out pretty clearly, and it even mentions nurses and medical tests, which makes it feel relatable, though terms like "ROC curve" and "calibration" sound a little intimidating.
3. **First thing I would click:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
To slide the cutoff and change how common the illness is to see how the same test can give very different false-alarm rates and accuracy depending on where you use it, and then use what you learned to solve three practice cases.

5. **List every word or sentence that confused you, quoting it.**
- `"ROC curve"` and `"area under the ROC curve"` / `"AUC, the c-statistic"`
- `"calibration (a calibration curve)"`
- `"the 230 cats scoring above 0.9 average 0.913, and 210 of them (91.3%) have it."` (I had to re-read this a couple of times to realize 0.913 and 91.3% were the same number.)
- `"the overconfident update (under “The test's scores”)"`
- `"PPV = sens × prev ÷ [sens × prev + (1 − spec) × (1 − prev)]"`
- `"the sigmoid of a raw score r, the log of how much more common that level is among sick cats than healthy ones. In a place where a share p of the cats are sick, the true share at that level is the sigmoid of r + log(p ÷ (1 − p))."`
- `"Youden's index"` and `"Wilcoxon (Mann–Whitney) statistic"`
- `"natural frequencies"` / `"Bayesian way"`
- `"Peek at the code"` / `"judge.js"` / `"world.js"` (all the JavaScript code blocks at the bottom)

6. **In your own words, what did you learn?**
I learned that a test's "accuracy" or a positive result doesn't mean the same thing everywhere. Even if a test is pretty good at catching sick cats and clearing healthy ones, when you use it somewhere where almost nobody is sick (like the cat show), most of the positive results end up being false alarms. I also learned that a high overall accuracy can be misleading—if 95% of cats are sick, a test that just panics and flags every single cat still looks 95% accurate. And a test's score (like 0.9) only means a 9-in-10 chance in the place where it was built, not automatically in a new place.

7. **What would make you give up and close the page?**
If I scrolled down past the three cases and saw the `"The science below"` section with the Bayes' theorem formula, `"sigmoid of r + log(p ÷ (1 − p))"`, and all the JavaScript code (`judge.js` and `world.js`), I might panic and think I'm supposed to understand all that math and programming to finish the page—even though it says "optional," seeing that much dense math and code makes me feel like I'm in the wrong class.

8. **One change that would make the goal clearer.**
In the `"Crack all three cases"` section, add a tiny hint or label showing *which* slider or number on the screen each case is asking you to watch (for example, pointing out that Case 2 is about watching "Flagged cats truly sick" and Case 3 is about watching "Right overall"), so you don't feel lost staring at all the percentages.
