You are reviewing an interactive teaching toy before it goes public. Audience: grad students outside computer science (pharmacy, medicine, nursing, business, law, policy), teens and undergrads in a nonprofit lab's seminars, and families (the test: a grandpa and his teen have fun together, and a nursing undergrad says 'that wasn't as scary as CS made it seem'). It is a free companion to Aggarwal's Neural Networks and Deep Learning (2nd ed.), not a copy of it.

You get: the page's visible text; the toy's guide for AI helpers, which holds every step of its
guided tour (only one shows at a time), its little world, the exact JavaScript it runs and its
science notes; and four screenshots (the first screen, a mid-tour step, the challenge, a phone).

Review it as a careful ML educator from outside the team. Look for:
1. Technical errors in any claim: math, code, history, neuroscience, cat facts.
2. Framing that could build a misconception a learner must unlearn later (for example about what a
   weight, a bias or an activation is; decision versus probability; what an output score means;
   what the picture shows versus what the math does; analogies that break; history).
3. Teaching: order, gaps, overload, anything a non-CS adult would trip on.
4. The goal: say in one sentence what the learner is meant to do or achieve, and whether a newcomer
   would see that goal early enough.

Write numbered findings, most important first. For each: severity (P1 must fix, P2 should fix,
P3 nice to have), the exact quoted text, why it's a problem, and a suggested rewrite. Skip praise.
Keep it under 1,200 words. Reply with the review only.

=== PAGE TEXT (as rendered, all collapsible sections opened) ===
All toys › Chapter 5: Learning the lesson, not the answers

Toy 5.3 · about 15 minutes · Aggarwal §5.3

Judging a Model

Your goal: slide the cutoff on a vet's quick test for 1,000 cats, and find out how often a positive result really means a sick cat, at Siggy's clinic and at a cat show. Then crack three cases.

These are the same questions doctors, nurses and pharmacists ask of any medical test, and machine learners ask of any model that says yes or no. You'll meet their textbook names (sensitivity, predictive value, the ROC curve, calibration) one at a time on Siggy's tour. The illness and the cats are synthetic: invented, with exact numbers, no real patients and no medical advice.

Start
Playing together? Once you reach free play, one of you picks a place and a cutoff; the other guesses how many flagged cats are truly sick before looking.

ONE TEST, TWO PLACES
Siggy's clinic
droopy whiskers: 500 of 1,000 have whisker wilt
The cat show
perky whiskers: 50 of 1,000 have it
THREE CASES
Catch 9 in 10
A coin-flip positive
The panicky test

First Siggy's 8-step tour, then the cases.

Synthetic: a made-up illness in made-up cats. No real patients, no medical advice.

↑ above the line: healthy
↓ below: has whisker wilt
shaded: test says “has it”

0.10
0.11
0.13
0.14
0.17
0.20
0.40
0.60
0.67
0.86
0.89
0.909
0.917

← lower scores
higher scores →

Cutoff: flags scores above 0.63
Siggy's clinic: 500 of 1,000 have whisker wilt

test says ↓
truth →
	has it	healthy	total
“has it”	
390
caught	
60
false alarms	450
“fine”	
110
missed	
440
cleared	550
total	500	500	1,000
Sick cats caught
sensitivity
78%
390 of 500
Healthy cats cleared
specificity
88%
440 of 500
Flagged cats truly sick
positive predictive value
86.7%
390 of 450
Cats called fine, truly healthy
negative predictive value
80%
440 of 550
Right overall
accuracy
83%
830 of 1,000
Fig. 1. 1,000 cats, one dot each, lined up in score order: one column per score, printed underneath (spaced evenly so you can see the cats; the scores themselves aren't). Right of the cutoff (shaded), the test says “has it”. Each dot's color is its box, as in the table.

Step 6 of 8 · Siggy says

Does 0.9 mean 9 in 10?

The test prints its scores like chances, from 0 to 1. Are they honest? Put the cats in groups by score (0 to 0.1, 0.1 to 0.2, and so on) and compare each group's average score with the share that really has whisker wilt. If they match, the group's dot sits on the dashed diagonal. Here they do: the 230 cats scoring above 0.9 average 0.913, and 210 of them (91.3%) have it. But I built these scores from these very cats. To trust them tomorrow, we'd check them on new cats.

Now slide to the cat show, 5%. Of the cats scoring above 0.9, how many really have whisker wilt? Read the line under Fig. 3.

Back
Skip to free play
Next
HOW COMMON IS WHISKER WILT HERE? · the prevalence, or base rate
Cats with it
50%

5%: the cat show
50%: Siggy's clinic
95%: a ward

Now: Siggy's clinic

0
0
0.5
0.5
1
1
the test's score (bin average) →
↑ share who really have it
honest
Fig. 3. Does a score mean what it says? One dot per group of scores (0 to 0.1, 0.1 to 0.2, …). Honest scores sit on the dashed diagonal.
Scores above 0.9: they average 0.913, and 210 of those 230 cats really have it (91.3%).

Start the tour again

Try this

Crack all three cases.

Each one is a question people face with real tests. Take Siggy's tour first: it's practice. From its last step on, and in free play, every case you crack gets a tick that stays.

1

Catch 9 in 10

Catch at least 9 in 10 sick cats while flagging the smallest share of healthy cats you can.

·

2

A coin-flip positive

Find a place and a cutoff where a positive test is a coin flip: between 45% and 55% of the flagged cats really have whisker wilt.

·

3

The panicky test

Make a “test” that flags every single cat as sick, yet scores 95% or more on accuracy.

·

0 of 3 cases cracked so far.

More to try
At Siggy's clinic, find the cutoff that makes the fewest mistakes (missed plus false alarms). Now find it at the cat show. Why is the answer there “flag no cat”?
Slide to 95%, a ward where nearly every cat has whisker wilt. How reassuring is a negative test now?
In free play, turn on the overconfident update (under “The test's scores”) at the cat show. Which score group is furthest from the diagonal?
Can you make the area under the ROC curve change with these controls? Why not?
Find the cutoff where the share of sick cats caught equals the share of healthy cats cleared. Now change the place. Why doesn't accuracy move there?
Find the cutoff where the share of sick cats caught plus the share of healthy cats cleared is biggest. Does it change from place to place? Does the fewest-mistakes cutoff?
Playing together: one of you sets a place and a cutoff; the other guesses how many of the flagged cats are truly sick, then looks.

What just happened

You judged one test four ways.

Every cat landed in a box: caught, missed, false alarm or cleared. Sensitivity and specificity count inside the truth's groups: of the sick cats, how many the test caught; of the healthy cats, how many it cleared. Moving the cutoff trades one for the other.

Predictive values count inside the test's groups: of the flagged cats, how many are sick; of the cats it called fine, how many are healthy. Those depend on how common the illness is, so a positive meant a sick cat 86.7% of the time at Siggy's clinic and 25.5% of the time at the cat show. Accuracy mixes everything, weighted toward whichever group is bigger, so a test that never found a sick cat looked 95% accurate where sick cats were rare, and one that flagged every cat looked just as good where nearly all were sick.

The ROC curve showed every cutoff at once. Its area (0.885) measures how well the scores rank the cats, and it never moved: moving the cutoff only slides the dot along the curve, changing the place keeps the pattern of scores inside each group, and the update keeps the ranking. That's also its blind spot: a high area won't warn you that at the cat show three in four positives are false alarms. Calibration asked a different question: does a score of 0.9 mean 9 in 10? It did where the test was tuned and nowhere else, and the update showed a test can rank just as well while its numbers stop matching what happens. A score is not a promise.

On this bench only the mix of cats changes from place to place. Real clinics differ in more ways than that, which is why a real test's numbers are checked again in each new setting (see “Do sensitivity and specificity really stay put?” below).

ON THE BENCH	IN THE TEXTBOOKS
caught · missed	true positive (TP) · false negative (FN)
false alarm · cleared	false positive (FP) · true negative (TN)
the four boxes	confusion matrix (a 2 × 2 table)
sick cats caught	sensitivity, recall, true positive rate
healthy cats cleared	specificity, true negative rate
flagged cats truly sick	positive predictive value (PPV), precision
cats called fine, truly healthy	negative predictive value (NPV)
right overall	accuracy
how common whisker wilt is	prevalence, base rate, prior probability
the cutoff	decision threshold, operating point
every cutoff at once · its area	ROC curve · AUC, the c-statistic
does 0.9 mean 9 in 10?	calibration (a calibration curve)
whole cats out of 1,000	natural frequencies

The science below · optional

For the curious: the formulas and the sources.

You don't need any of this to play. Open a section if you want the formulas, the history or the fine print.

The formulas

For any cutoff, count the four boxes. Then:

sensitivity = caught ÷ (caught + missed)
specificity = cleared ÷ (cleared + false alarms)
PPV = caught ÷ (caught + false alarms)
NPV = cleared ÷ (cleared + missed)
accuracy = (caught + cleared) ÷ all cats

At Siggy's clinic with the tour's cutoff (it flags scores above 0.63): sensitivity 390 ÷ 500 = 78%, specificity 440 ÷ 500 = 88%, PPV 390 ÷ 450 = 86.7%, NPV 440 ÷ 550 = 80%, accuracy 830 ÷ 1,000 = 83%.

Sensitivity and specificity are shares inside one group the truth made (the sick, the healthy). PPV and NPV are shares inside a group the test made (the flagged, the called fine), which holds cats from both, so they depend on how big each group is. Accuracy is prevalence × sensitivity + (1 − prevalence) × specificity: a weighted average that leans on whichever group is bigger (Alberg and colleagues, 2004).

Some of these can have nothing to count. A test that flags no cat has no positives, so its PPV is 0 ÷ 0: undefined, and the bench says “no cats”. The same goes for NPV when a test flags every cat.

Same test, different place: Bayes' theorem

Altman and Bland's formula for the positive predictive value is

PPV = sens × prev ÷ [sens × prev + (1 − spec) × (1 − prev)]

At the cat show: 0.78 × 0.05 ÷ (0.78 × 0.05 + 0.12 × 0.95) = 0.039 ÷ 0.153 = 25.5%, exactly what counting gives: 39 of 153 flagged cats. This is Bayes' theorem: Altman and Bland call the prevalence “the prior probability of disease”, and the positive predictive value its revised, posterior probability. As their note puts it, “Predictive values observed in one study do not apply universally.”

Counting, as you did, is close to how Thomas Bayes himself put it. His essay, published after his death in 1763, has a fifth proposition that is the same ratio: both events together, over the second event. Gigerenzer and Hoffrage point out that their counting rule corresponds to it.

Why count cats instead of percents?

In 1995, Gigerenzer and Hoffrage gave students 15 problems like this one, each two ways. As probabilities: 1% have the disease, 80% of those test positive, 9.6% of the healthy test positive. As counts out of a fixed group: 10 of every 1,000 have it, 8 of those 10 test positive, 95 of the other 990 test positive too. (The right answer is 8 of the 103 who test positive, about 7.8%.) Across the problems, 16% of the answers to the probability versions were worked out the Bayesian way, and 46% of the answers to the count versions. They called these frequency formats; their later papers call them natural frequencies. With physicians and a colorectal-screening problem, Hoffrage and colleagues (2000) reported 1 of 24 answering correctly from probabilities, and 16 of 24 others from natural frequencies. This bench counts in whole cats for the same reason.

Do sensitivity and specificity really stay put?

On this bench, yes, by design: each place is a different crowd of 1,000 cats, with more or fewer of them sick but exactly the same pattern of scores among the sick cats and among the healthy cats, so the share of sick cats caught and the share of healthy cats cleared can't change. That's what the arithmetic predicts when nothing else changes.

In real clinics, the things that change the base rate tend to change other things too: who gets referred, how far along their illness is, what the person reading the test expects. Ransohoff and Feinstein (1978) warned that unless a test is checked on a broad spectrum of sick and healthy patients, it can get “falsely high values”. Across 23 reviews of test studies, Mariska Leeflang and colleagues (2013) found sensitivity or specificity changing by up to 40 percentage points between a review's lowest- and highest-prevalence studies; specificity tended to be lower where the condition was more common, with no such pattern for sensitivity. They add, carefully: “We do not and cannot claim that changes in prevalence cause differences in sensitivity and specificity.”

The ROC curve and its area

Each cutoff gives one point: across, the share of healthy cats flagged (1 − specificity); up, the share of sick cats caught (sensitivity). Altman and Bland write that these plots “were developed in the 1950s for evaluating radar signal detection”. A useless test gives the straight diagonal, and an area of a half, “equivalent to tossing a coin”.

The area under the curve is the chance that a randomly chosen sick cat scores higher than a randomly chosen healthy one, with ties counted half: here the sick cat scores higher in 86.6% of pairs and ties in 3.8%, so the area is 0.885, at every place. Hanley and McNeil (1982) spelled this out for radiology and showed it is the number the Wilcoxon (Mann–Whitney) statistic estimates; they credit the idea to Green and Swets (1966) and Bamber (1975). With ties counted half, it equals the area under the straight-line curve exactly, and that's how judge.js computes it: every sick cat against every healthy cat.

The area judges ranking, nothing else. It can't move when the illness gets rarer (each point is two shares counted inside a group), and it can't tell you whether a score of 0.9 means 9 in 10.

Ranking is not calibration

A forecaster is calibrated if, of all the days she says 30% chance of rain, it rains on about 30% of them (A. P. Dawid's definition, 1982; Toy 1.5). The quick test is calibrated at Siggy's clinic, and nowhere else: at the cat show its scores overstate the risk (21 of the 59 cats scoring above 0.9 have whisker wilt), and where most cats are sick they understate it.

In a paper titled “Calibration: the Achilles heel of predictive analytics”, Van Calster and colleagues (2019) give a real example: two heart-risk models with nearly the same area under the ROC curve (0.771 and 0.776). The one with the slightly bigger area overestimated risk, and at a 20% treatment threshold it would select “almost twice as many (206 per 1000 men)” aged 35 to 74 as the well-calibrated one (110). They warn that a model “developed in a setting with a high disease incidence” can overestimate risk where the incidence is lower, and that an overfitted model gives predicted risks that are “too extreme”, too high for the high-risk and too low for the low-risk, which is what the update does at Siggy's clinic. Guo and colleagues (2017) found modern neural networks often overconfident in the same way (Toy 1.5).

A neat fact the bench can prove: at Siggy's clinic each level's score is the sigmoid of a raw score r, the log of how much more common that level is among sick cats than healthy ones. In a place where a share p of the cats are sick, the true share at that level is the sigmoid of r + log(p ÷ (1 − p)). Retuning the test for a new place means adding the same number to every raw score: a new bias (Toy 1.3). The ranking, and so the ROC curve, can't change; only the calibration does.

This bench's test is calibrated at Siggy's clinic because its scores were built from her clinic's cats. Real tests are never that exact: calibration is something to check on fresh cases, in every new setting.

Choosing a cutoff

No cutoff suits every purpose. Altman and Bland say the choice should weigh “the costs (not just financial) of false negative and false positive diagnoses” and the prevalence. For population cancer screening, they note, the cutoff is set for high sensitivity, at the cost of many false positives who can then be sorted out by a further test.

One common summary is sensitivity + specificity − 1, called Youden's index after W. J. Youden's 1950 paper; C. S. Peirce published the same score in 1884 (see the history drawer). On this bench it is biggest, 0.68, for the cutoff that flags scores above 0.50, at every place. The cutoff with the fewest mistakes is a different matter. The two rules are the same rule only when the sick and healthy groups are the same size, though they can still pick the same cutoff elsewhere: here that cutoff makes the fewest mistakes from 40% to 60% (sharing first place with a neighbor at 40% and at 60%). Further out they drift apart, until the fewest-mistakes rule gives up on testing altogether: at the cat show it's “flag no cat”, which makes 50 mistakes, every one of them a missed sick cat; at 90% “flag every cat” ties for fewest, and at 95% it wins outright.

What this has to do with neural networks

A network that sorts cases into two groups works like this test: it gives each case a score (often through a sigmoid, Toy 1.1), and someone picks a cutoff. Machine learners call sensitivity recall and PPV precision; Takaya Saito and Marc Rehmsmeier (2015) argue that for rare classes a precision–recall plot is more informative than the ROC curve, because precision moves with the base rate the way PPV does here. Aggarwal's §5.3, “Generalization Issues in Model Tuning and Evaluation”, is about judging a model on data it hasn't seen (its first subsection is “Evaluating with Hold-Out and Cross-Validation”); this toy is about what to measure once you have that data.

Where the words come from

“Sensitivity” and “specificity” began as words from early-1900s blood tests for syphilis (Nicholas Binney, Christopher Hyde and Patrick Bossuyt, 2021). In 1947 Jacob Yerushalmy, of the U.S. Public Health Service's tuberculosis program, set them out as two probabilities for judging chest X-ray readings: “the probability of correct diagnosis of ‘positive’ cases” and of “‘negative’ cases”. He called measuring both “the usual procedure”. By 1966 “predictive value” was in the title of a paper in the New England Journal of Medicine (T. J. Vecchio).

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §5.3, p. 174. The clinical measures here go beyond the book.
D. G. Altman and J. M. Bland, “Diagnostic tests 1: sensitivity and specificity,” BMJ 308 (1994): 1552, doi:10.1136/bmj.308.6943.1552; “Diagnostic tests 2: predictive values,” BMJ 309 (1994): 102, doi:10.1136/bmj.309.6947.102; “Diagnostic tests 3: receiver operating characteristic plots,” BMJ 309 (1994): 188, doi:10.1136/bmj.309.6948.188. One page each, free.
J. A. Hanley and B. J. McNeil, “The meaning and use of the area under a receiver operating characteristic (ROC) curve,” Radiology 143 (1982): 29–36, doi:10.1148/radiology.143.1.7063747.
G. Gigerenzer and U. Hoffrage, “How to improve Bayesian reasoning without instruction: frequency formats,” Psychological Review 102 (1995): 684–704, doi:10.1037/0033-295X.102.4.684. U. Hoffrage, S. Lindsey, R. Hertwig and G. Gigerenzer, “Communicating statistical information,” Science 290 (2000): 2261–2262, doi:10.1126/science.290.5500.2261.
Anthony J. Alberg and colleagues, “The use of ‘overall accuracy’ to evaluate the validity of screening or diagnostic tests,” Journal of General Internal Medicine 19 (2004): 460–465, doi:10.1111/j.1525-1497.2004.30091.x.
D. F. Ransohoff and A. R. Feinstein, “Problems of spectrum and bias in evaluating the efficacy of diagnostic tests,” New England Journal of Medicine 299 (1978): 926–930, doi:10.1056/NEJM197810262991705. Mariska M. G. Leeflang and colleagues, “Variation of a test's sensitivity and specificity with disease prevalence,” CMAJ 185 (2013): E537–E544, doi:10.1503/cmaj.121286.
B. Van Calster and colleagues, “Calibration: the Achilles heel of predictive analytics,” BMC Medicine 17 (2019): 230, doi:10.1186/s12916-019-1466-7. A. P. Dawid, “The well-calibrated Bayesian,” JASA 77 (1982): 605–610, doi:10.1080/01621459.1982.10477856. C. Guo and colleagues, “On calibration of modern neural networks,” ICML 2017, PMLR 70:1321–1330.
Takaya Saito and Marc Rehmsmeier, “The precision-recall plot is more informative than the ROC plot when evaluating binary classifiers on imbalanced datasets,” PLOS ONE 10 (2015): e0118432, doi:10.1371/journal.pone.0118432.
Jacob Yerushalmy, “Statistical problems in assessing methods of medical diagnosis, with special reference to X-ray techniques,” Public Health Reports 62 (1947): 1432–1449, JSTOR. Nicholas Binney, Christopher Hyde and Patrick M. Bossuyt, “On the origin of sensitivity and specificity,” Annals of Internal Medicine 174 (2021): 401–407, doi:10.7326/M20-5028.
A. H. Murphy, “The Finley affair: a signal event in the history of forecast verification,” Weather and Forecasting 11 (1996): 3–20, doi:10.1175/1520-0434(1996)011<0003:TFAASE>2.0.CO;2. The story in the drawer, with Gilbert's and Peirce's replies.
C. S. Peirce, “The numerical measure of the success of predictions,” Science 4 (1884): 453–454, doi:10.1126/science.ns-4.93.453.b. W. J. Youden, “Index for rating diagnostic tests,” Cancer 3 (1950): 32–35.
Thomas Bayes, “An essay towards solving a problem in the doctrine of chances,” Philosophical Transactions of the Royal Society 53 (1763): 370–418, doi:10.1098/rstl.1763.0053.

Peek at the code

The judge, in 104 lines.

This is the exact code the toy counts with, no statistics library: plain JavaScript you can read top to bottom. The second file is how the 1,000 synthetic cats are made. You don't need either to play.

Show the judge
// judge.js: judging a yes-or-no test on a crowd of cats.
// This is the real code the toy runs, shown as it is. No libraries.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: wins and ties counted apart)

// Every cat has a truth (it has the illness or it doesn't) and a
// score from the test. Cats who share a score share a "level", so
// we count them level by level, from the lowest score up:
//   levels = [{ sick: 10, healthy: 90, score: 0.1 }, ...]
// The test says "has it" for every level from `cut` up. A cut of 0
// flags every cat; a cut of levels.length flags none.

// The four boxes every cat lands in.
export function confusion(levels, cut) {
  const box = { caught: 0, falseAlarm: 0, missed: 0, cleared: 0 };
  levels.forEach((lv, i) => {
    if (i >= cut) {
      box.caught += lv.sick;      // has it, and the test says so
      box.falseAlarm += lv.healthy; // healthy, but flagged
    } else {
      box.missed += lv.sick;      // has it, but the test says fine
      box.cleared += lv.healthy;  // healthy, and the test says so
    }
  });
  return box;
}

// Each measure is a count out of a total. We keep both numbers, so
// the page can say "39 of 153" and never round it into a myth.
export function measures(box) {
  const { caught, falseAlarm, missed, cleared } = box;
  const of = (n, d) => ({ n, d });
  return {
    // of the cats who have it, how many the test catches
    sensitivity: of(caught, caught + missed),
    // of the healthy cats, how many the test clears
    specificity: of(cleared, cleared + falseAlarm),
    // of the cats the test flags, how many really have it
    ppv: of(caught, caught + falseAlarm),
    // of the cats the test clears, how many really are healthy
    npv: of(cleared, cleared + missed),
    // of all the cats, how many the test gets right
    accuracy: of(caught + cleared,
      caught + falseAlarm + missed + cleared),
  };
}

// The ROC curve: one point for every cutoff, from "flag every cat"
// to "flag none". Across: the share of healthy cats flagged.
// Up: the share of sick cats caught.
export function roc(levels) {
  const points = [];
  for (let cut = 0; cut <= levels.length; cut++) {
    const m = measures(confusion(levels, cut));
    points.push({
      cut,
      x: 1 - m.specificity.n / m.specificity.d,
      y: m.sensitivity.n / m.sensitivity.d,
    });
  }
  return points;
}

// Pair every sick cat with every healthy cat. In what share of the
// pairs does the sick one score higher? In what share do they tie?
export function pairs(levels) {
  let higher = 0, tied = 0, healthyBelow = 0;
  let sick = 0, healthy = 0;
  for (const lv of levels) {
    higher += lv.sick * healthyBelow; // healthy cats scored lower
    tied += lv.sick * lv.healthy;     // healthy cats, same score
    healthyBelow += lv.healthy;
    sick += lv.sick;
    healthy += lv.healthy;
  }
  const all = sick * healthy;
  return { higher: higher / all, tied: tied / all };
}

// The area under the ROC curve is that ranking score: a win counts
// 1 and a tie counts a half (Hanley & McNeil, 1982).
export function auc(levels) {
  const { higher, tied } = pairs(levels);
  return higher + tied / 2;
}

// Calibration: sort the cats into bins by score (0 to 0.1, 0.1 to
// 0.2, ...) and set each bin's average score beside the share of
// its cats who really have the illness. Honest scores match.
export function calibration(levels, bins = 10) {
  const out = Array.from({ length: bins },
    () => ({ cats: 0, sick: 0, scoreSum: 0 }));
  for (const lv of levels) {
    const i = Math.min(bins - 1, Math.floor(lv.score * bins + 1e-9));
    const cats = lv.sick + lv.healthy;
    out[i].cats += cats;
    out[i].sick += lv.sick;
    out[i].scoreSum += cats * lv.score;
  }
  return out.map((b, i) => ({
    from: i / bins, to: (i + 1) / bins, cats: b.cats, sick: b.sick,
    said: b.cats ? b.scoreSum / b.cats : null, // average score
    really: b.cats ? b.sick / b.cats : null,   // share who have it
  }));
}

Fig. 4. judge.js, imported into this page from the same file the bench uses.
Show how the cats are made
// world.js: the 1,000 synthetic cats of "Judging a Model".
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: scores worked out exactly)
// Synthetic data: a made-up illness, made-up cats, exact numbers.
// No real patients and no medical advice.

// Whisker wilt is invented. The vet's quick test gives each cat a
// score, and cats come in 13 levels, from the lowest score up.
// Each pair says how the sick cats and the healthy cats spread
// over the levels, in fiftieths of each group (2% steps):
//   [sick, healthy]: the sick cats crowd the high scores and the
//   healthy cats the low ones, with some overlap in between.
export const SPREAD = [
  [1, 9], [1, 8], [1, 7], [1, 6], [1, 5], [1, 4], [2, 3],
  [3, 2], [4, 2], [6, 1], [8, 1], [10, 1], [11, 1],
];

export const CATS = 1000;
// How common whisker wilt is, in percent of the 1,000 cats. It
// moves in steps of 5, so every count below is a whole cat.
export const COMMON = { min: 5, max: 95, step: 5 };
export const CLINIC = 50; // Siggy's clinic: droopy whiskers
export const SHOW = 5;    // the cat show: perky whiskers

// The test was tuned at Siggy's clinic, where half the cats have
// whisker wilt. There, a level's score is exactly the share of
// its cats who have it: sick / (sick + healthy). A network would
// get there with a raw score, log(sick / healthy), then the
// sigmoid squash, 1 / (1 + e^-raw): the same number.
// The "overconfident update" doubles every raw score first, which
// works out to sick² / (sick² + healthy²).
export function scoreOf([sick, healthy], update = false) {
  const k = update ? 2 : 1;
  return sick ** k / (sick ** k + healthy ** k);
}

// One clinic: 1,000 cats, `common` percent of them sick, each
// level's count of sick and healthy cats, and the test's score.
export function clinic(common, update = false) {
  const ok = common >= COMMON.min && common <= COMMON.max;
  if (!ok || common % COMMON.step !== 0) {
    throw new Error(`world.js: no clinic at ${common}% sick`);
  }
  const sick = (CATS * common) / 100;
  const healthy = CATS - sick;
  return SPREAD.map((pair) => ({
    sick: (pair[0] * sick) / 50,
    healthy: (pair[1] * healthy) / 50,
    score: scoreOf(pair, update),
  }));
}

Fig. 5. world.js: the synthetic population, the two places and the update.

From Rummage's history drawer · 1884

The tornado forecaster who lost to “no”.

In July 1884, Sergeant John P. Finley published his tornado predictions, judged by how many came out right, and they looked superb. Of 2,803 forecasts, 28 predicted a tornado that came, 72 predicted one that didn't, 23 missed a tornado, and 2,680 correctly said there'd be none: 96.6% right. Two months later, in the same journal, G. K. Gilbert pointed out that forecasting “no tornado” on every one of the 2,803 occasions, which needed no “study of the meteorological record”, would have scored 98.2%.

That November, in Science, the philosopher C. S. Peirce proposed a score that gives credit for knowing when to say yes. A guesser, he wrote, “may know how often he ought to answer ‘yes;’ but I give him no credit for that, because he is ignorant when he ought to answer ‘yes.’” His score adds the share of tornadoes caught to the share of no-tornado cases called right, and takes away 1. For Finley it came to 0.523. It is the same score W. J. Youden proposed for diagnostic tests in 1950, 66 years later.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/judging/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 5.2
Hide Some Answers
Next · Toy 5.4 →
Shrink the Weights

Chapter 5 · Teaching Deep Learners to Generalize

5.1
Too Good to Be True
5.2
Hide Some Answers
5.3
Judging a Model
you're here
5.4
Shrink the Weights
5.5
Practice with Missing Whiskers
5.6
Ask the Whole Litter
5.7
Know When to Stop
5.8
Clean Up the Picture

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Judging a Model · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/judging/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.3, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/judging (MIT).

## The learner's goal

Move the cutoff on a vet's quick test for a made-up cat illness ("whisker wilt") in a synthetic population of 1,000 cats, and find out what a positive result really means at two places: Siggy's clinic, where cats come in with droopy whiskers and 50% have it, and a cat show, where 5% do. Then crack three cases: (1) catch at least 9 in 10 sick cats while flagging the smallest share of healthy cats you can; (2) find a place and a cutoff where a positive test is a coin flip: between 45% and 55% of the flagged cats really have whisker wilt; (3) make a “test” that flags every single cat as sick, yet scores 95% or more on accuracy. Along the way: the confusion matrix in natural frequencies, sensitivity and specificity as a trade-off along the cutoff, positive and negative predictive values that depend on the base rate, why accuracy misleads for a rare condition, the ROC curve and its area as a measure of ranking, and calibration (whether a score of 0.9 means 9 in 10) as a separate question.

## How to help

- Ask before telling: "before you slide to the cat show, guess: will more or fewer of the flagged cats be truly sick?"
- Speak in natural frequencies first, then percents: "390 of the 450 flagged cats" before "PPV 86.7%". The page always shows both, and every percent is a share of whole cats on screen.
- Don't hand over the cases' settings unless asked outright. Hints that keep the thinking theirs: case 1 is about the shares (sensitivity and specificity), so the answer is the same at every place; for case 2, a positive's meaning depends on both the cutoff and the place, so suggest holding one still and moving the other (flagging every cat also works, sneakily: a positive then means exactly the base rate, and Siggy says so); case 3 is the mirror of the tour's lazy test (which flagged no cat at the cat show): ask what would make flagging every cat look accurate.
- Cases count only when the learner's own move makes them, in the last tour step ("Your turn: three cases") or in free play, and stay ticked. Earlier steps are practice and each starts from its own preset.
- Be exact about what stays put. In this toy, the "how common" slider changes only the mix of sick and healthy cats and keeps exactly the same pattern of scores among the sick cats and among the healthy cats (each place is a different crowd of 1,000), so sensitivity, specificity, the ROC curve and its area stay exactly the same. PPV, NPV and calibration change; accuracy changes too, except at the one cutoff where sensitivity equals specificity (scores above 0.50, 84% each), where it is 84% at every place. In real clinics, what changes the base rate (referral, spectrum of disease, the reader's expectations) can shift sensitivity and specificity too: across 23 meta-analyses, specificity tended to be lower where the condition was more common (Leeflang et al. 2013, CMAJ), and they say they cannot claim prevalence causes it. Don't teach "sensitivity and specificity never change", and don't teach "prevalence changes sensitivity".
- Keep "a score is not a promise" (the toy box's house wording): the test's scores are calibrated only at Siggy's clinic, where it was tuned. At the cat show, a score above 0.9 means only about 1 in 3 (21 of 59 cats). The overconfident update makes the scores more extreme without changing the ranking, so the ROC curve and the area don't move; at Siggy's clinic, where the tuned scores were exact, calibration gets worse (top scores promise too much, bottom scores too little). Elsewhere it can move a bin either way: what changes is that the scores no longer match what happens.
- The area under the ROC curve is a ranking probability: a random sick cat outscores a random healthy cat, with ties counting half (Hanley & McNeil 1982). It is not the chance the test is right about a cat, and it says nothing about calibration (Van Calster et al. 2019).
- No medical advice: whisker wilt and its test are invented, and the numbers were built to be exact, not to mimic any real test. If the learner asks about a real test, point them to its published evaluation and a clinician; the reasoning here transfers, the numbers don't.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, teens), and some are working clinicians. Keep the math optional and the clinical framing precise.

## What the toy shows

Accuracy can lie. Base rates, sensitivity, specificity, ROC curves and calibration, on a synthetic health check.

### The guided tour (what Siggy says, step by step)

1. **A thousand cats, one quick test.** Welcome to my clinic! This month 1,000 cats came in with droopy whiskers, and every dot is one of them. The dark dots below the line have whisker wilt (a made-up cat illness, so nobody panic); the light dots above it don't. The vet's quick test gives each cat a score, low on the left, high on the right, and says “has it” for every cat right of the cutoff. So every cat lands in one of four boxes: caught, missed, false alarm or cleared.
   *Try it:* Drag the cutoff, just under the dots. Watch cats change box, and the table count them.
2. **Catching or clearing?** Two numbers judge the test on cats whose truth we know. Of the sick cats, what share does it catch? That's its sensitivity. Of the healthy cats, what share does it clear? That's its specificity. Slide the cutoff left and it catches more sick cats, but flags more healthy ones too. Slide it right and it's the other way round. Every cutoff is a trade.
   *Try it:* Find a cutoff where both are at least 80%. Is there more than one?
3. **What does a positive mean?** I've put the cutoff back where we started. Now a cat tests positive. Is she sick? Of the cats the test flags, the share who really are is its positive predictive value. At my clinic, 390 of the 450 flagged cats really have whisker wilt (86.7%). The negative predictive value asks the same of the cats the test calls fine: how many are really healthy?
   *Try it:* Slide “how common” from 50% down to 5%, the cat show, and leave the cutoff alone. The counts change, but do the shares of sick cats caught and healthy cats cleared? How many flagged cats are truly sick now?
   *Note:* Here only the mix of sick and healthy cats changes (each group keeps the same pattern of scores), so the share of sick cats caught and the share of healthy cats cleared stay put. In real clinics, the things that change the mix (who gets sent, how sick they are) can shift those shares too.
4. **The lazy test.** Back to the cat show: 1,000 cats with perky whiskers, and only 50 of them have whisker wilt. One more number: accuracy counts every right answer, sick or healthy. Right now the test is right about 875 of the 1,000 cats (87.5%). Here's a trick: a “test” that says “fine” to every single cat.
   *Try it:* Drag the cutoff all the way right, so the test flags no cat. What happens to accuracy? How many sick cats did it find?
5. **Every cutoff at once.** Back at my clinic, with the starting cutoff. Each cutoff gives the test a pair of numbers: the share of sick cats it catches, and the share of healthy cats it flags by mistake. At the tour's cutoff that's 0.78 up (78% of sick cats caught) and 0.12 across (12% of healthy cats flagged: the 88% cleared, turned around). Plot every cutoff's pair and you get this curve, an ROC curve. The area under it says how well the scores rank the cats: pick one sick cat and one healthy cat at random. The sick one scores higher 86.6% of the time, and they tie 3.8% of the time; count a tie as half a win and you get the area, 0.885. An area of 1 would mean every sick cat outscores every healthy one; 0.5 is a coin toss.
   *Try it:* Move the cutoff and watch the orange dot ride the curve. Then change how common whisker wilt is. Does the curve move?
6. **Does 0.9 mean 9 in 10?** The test prints its scores like chances, from 0 to 1. Are they honest? Put the cats in groups by score (0 to 0.1, 0.1 to 0.2, and so on) and compare each group's average score with the share that really has whisker wilt. If they match, the group's dot sits on the dashed diagonal. Here they do: the 230 cats scoring above 0.9 average 0.913, and 210 of them (91.3%) have it. But I built these scores from these very cats. To trust them tomorrow, we'd check them on new cats.
   *Try it:* Now slide to the cat show, 5%. Of the cats scoring above 0.9, how many really have whisker wilt? Read the line under Fig. 3.
7. **Same order, new numbers.** Like the neuron in Toy 1.1, the test works out a raw score (below zero when it leans toward healthy, above zero when it leans toward sick) and squashes it between 0 and 1. Now the maker sends an update that doubles every raw score before the squash, so low scores sink toward 0 and high ones climb toward 1 (Toy 1.5 did the same to my toys). Not one cat changes place in line. My cutoff sits between the same two groups of cats, so it flags exactly the same cats, and the curve and its area don't budge. But the scores get more extreme, so a clinic that kept a fixed number instead (flag every score of 0.9 and up) would flag 390 cats after the update, not 230.
   *Try it:* Switch on the overconfident update and watch the calibration chart. Which scores now promise too much, and which too little?
8. **Your turn: three cases.** Now the challenge, and from here on your settings count. Case 1: catch at least 9 in 10 sick cats while flagging the smallest share of healthy cats you can. Case 2: find a place and a cutoff where a positive is a coin flip, with 45% to 55% of the flagged cats truly sick. Case 3: the mirror of my lazy test. Make a “test” that flags every single cat as sick, yet scores 95% or more on accuracy.
   *Try it:* Use the cutoff and how common whisker wilt is. The tracker under the dots ticks each case you crack.

### The world

1,000 synthetic cats per place, in 13 score levels. Each level holds a fixed share of the sick cats and of the healthy cats (in fiftieths: sick 1, 1, 1, 1, 1, 1, 2, 3, 4, 6, 8, 10, 11; healthy 9, 8, 7, 6, 5, 4, 3, 2, 2, 1, 1, 1, 1, from the lowest score up), so every count is a whole cat when the share who are sick moves in steps of 5% from 5% to 95%. The test was tuned at Siggy's clinic (50% sick), where each level's score is exactly the share of its cats who are sick: 0.10, 0.11, 0.13, 0.14, 0.17, 0.20, 0.40, 0.60, 0.67, 0.86, 0.89, 0.909, 0.917. The overconfident update doubles each level's raw score (log of sick share over healthy share) before the sigmoid. The cutoff sits between levels (0 flags every cat, 13 flags none) and is printed as a number strictly between them; the test says "has it" for every level from the cutoff up. A fixed numeric threshold would behave differently under the update (at Siggy's clinic, "0.9 and up" flags 230 cats as tuned and 390 after); the slider instead keeps the cutoff between the same two levels. Every tour step starts at 50% with a cutoff that flags scores above 0.63 and the scores as tuned, except "The lazy test", which starts at the cat show. At the start: sensitivity 390 of 500 (78%), specificity 440 of 500 (88%), PPV 390 of 450 (86.7%), NPV 440 of 550 (80%), accuracy 830 of 1000 (83%). Same cutoff at the cat show: PPV 39 of 153 (25.5%), accuracy 875 of 1000 (87.5%); flagging no cat there gives accuracy 950 of 1000 (95%). Area under the ROC curve: 0.8852 at every place (a random sick cat outscores a random healthy one in 86.64% of pairs and ties in 3.76%; ties count half).

### What the glow means

Dots: one per cat, lined up by score (low left, high right), healthy cats stacked above the line and sick cats below it. Colors by box: caught (sick, flagged) dark purple; missed (sick, not flagged) dark orange; false alarm (healthy, flagged) light orange; cleared (healthy, not flagged) light lilac. The shaded region right of the cutoff is what the test calls "has it". The matrix uses the same colors. The ROC chart marks the current cutoff with an orange dot; the calibration chart draws one dot per score bin (0 to 0.1, ..., 0.9 to 1), sized by its number of cats, against the diagonal of honest scores.

## The code the toy runs (exactly)

```js
// judge.js: judging a yes-or-no test on a crowd of cats.
// This is the real code the toy runs, shown as it is. No libraries.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: wins and ties counted apart)

// Every cat has a truth (it has the illness or it doesn't) and a
// score from the test. Cats who share a score share a "level", so
// we count them level by level, from the lowest score up:
//   levels = [{ sick: 10, healthy: 90, score: 0.1 }, ...]
// The test says "has it" for every level from `cut` up. A cut of 0
// flags every cat; a cut of levels.length flags none.

// The four boxes every cat lands in.
export function confusion(levels, cut) {
  const box = { caught: 0, falseAlarm: 0, missed: 0, cleared: 0 };
  levels.forEach((lv, i) => {
    if (i >= cut) {
      box.caught += lv.sick;      // has it, and the test says so
      box.falseAlarm += lv.healthy; // healthy, but flagged
    } else {
      box.missed += lv.sick;      // has it, but the test says fine
      box.cleared += lv.healthy;  // healthy, and the test says so
    }
  });
  return box;
}

// Each measure is a count out of a total. We keep both numbers, so
// the page can say "39 of 153" and never round it into a myth.
export function measures(box) {
  const { caught, falseAlarm, missed, cleared } = box;
  const of = (n, d) => ({ n, d });
  return {
    // of the cats who have it, how many the test catches
    sensitivity: of(caught, caught + missed),
    // of the healthy cats, how many the test clears
    specificity: of(cleared, cleared + falseAlarm),
    // of the cats the test flags, how many really have it
    ppv: of(caught, caught + falseAlarm),
    // of the cats the test clears, how many really are healthy
    npv: of(cleared, cleared + missed),
    // of all the cats, how many the test gets right
    accuracy: of(caught + cleared,
      caught + falseAlarm + missed + cleared),
  };
}

// The ROC curve: one point for every cutoff, from "flag every cat"
// to "flag none". Across: the share of healthy cats flagged.
// Up: the share of sick cats caught.
export function roc(levels) {
  const points = [];
  for (let cut = 0; cut <= levels.length; cut++) {
    const m = measures(confusion(levels, cut));
    points.push({
      cut,
      x: 1 - m.specificity.n / m.specificity.d,
      y: m.sensitivity.n / m.sensitivity.d,
    });
  }
  return points;
}

// Pair every sick cat with every healthy cat. In what share of the
// pairs does the sick one score higher? In what share do they tie?
export function pairs(levels) {
  let higher = 0, tied = 0, healthyBelow = 0;
  let sick = 0, healthy = 0;
  for (const lv of levels) {
    higher += lv.sick * healthyBelow; // healthy cats scored lower
    tied += lv.sick * lv.healthy;     // healthy cats, same score
    healthyBelow += lv.healthy;
    sick += lv.sick;
    healthy += lv.healthy;
  }
  const all = sick * healthy;
  return { higher: higher / all, tied: tied / all };
}

// The area under the ROC curve is that ranking score: a win counts
// 1 and a tie counts a half (Hanley & McNeil, 1982).
export function auc(levels) {
  const { higher, tied } = pairs(levels);
  return higher + tied / 2;
}

// Calibration: sort the cats into bins by score (0 to 0.1, 0.1 to
// 0.2, ...) and set each bin's average score beside the share of
// its cats who really have the illness. Honest scores match.
export function calibration(levels, bins = 10) {
  const out = Array.from({ length: bins },
    () => ({ cats: 0, sick: 0, scoreSum: 0 }));
  for (const lv of levels) {
    const i = Math.min(bins - 1, Math.floor(lv.score * bins + 1e-9));
    const cats = lv.sick + lv.healthy;
    out[i].cats += cats;
    out[i].sick += lv.sick;
    out[i].scoreSum += cats * lv.score;
  }
  return out.map((b, i) => ({
    from: i / bins, to: (i + 1) / bins, cats: b.cats, sick: b.sick,
    said: b.cats ? b.scoreSum / b.cats : null, // average score
    really: b.cats ? b.sick / b.cats : null,   // share who have it
  }));
}
```

## The science, briefly

- Sensitivity = caught / (caught + missed); specificity = cleared / (cleared + false alarms); PPV = caught / (caught + false alarms); NPV = cleared / (cleared + missed); accuracy = (caught + cleared) / all. In machine learning, sensitivity is recall and PPV is precision (Saito & Rehmsmeier 2015).
- Bayes: PPV = sens × prev / [sens × prev + (1 − spec)(1 − prev)] (Altman & Bland 1994, BMJ 309:102). Accuracy = prev × sens + (1 − prev) × spec, so it leans on whichever group is bigger (Alberg et al. 2004).
- Natural frequencies (counts out of a fixed population) make these calculations easier for students and physicians than probabilities: Gigerenzer & Hoffrage 1995 (their term: frequency formats); Hoffrage et al. 2000.
- ROC curves plot sensitivity against 1 − specificity for every cutoff; developed in the 1950s for radar signal detection (Altman & Bland 1994, BMJ 309:188). The area equals the probability a random diseased case outranks a random non-diseased one, ties counted half, matching the trapezoid rule (Hanley & McNeil 1982, after Green & Swets 1966 and Bamber 1975).
- Calibration: of the cases given score p, a share p have the condition (Dawid 1982). Discrimination (AUC) and calibration are different; a model developed where the condition is common overestimates risk where it is rarer; overfitting makes predictions too extreme (Van Calster et al. 2019). Because each level's honest score is σ(log likelihood ratio + log prior odds), retuning for a new place is a shift of every raw score by log(new odds / old odds): a new bias.
- Choosing a cutoff weighs the costs of misses and false alarms, and the prevalence (Altman & Bland 1994). Youden's J = sensitivity + specificity − 1 (1950), published earlier by C. S. Peirce (1884) as his i. Maximizing J and making the fewest mistakes are the same rule only when the two groups are the same size; they can still pick the same cutoff elsewhere (here from 40% to 60%), and they part ways toward the extremes (at the cat show, fewest mistakes means flagging no cat).
- History: sensitivity and specificity began in early-1900s serology (Binney, Hyde & Bossuyt 2021); Yerushalmy (1947) set them out as two probabilities for judging chest X-ray readings. Finley's 1884 tornado forecasts show the accuracy trap: G. K. Gilbert pointed out that always forecasting "no tornado" would have scored higher (98.2%) than Finley (96.6%); that November C. S. Peirce proposed his i in Science (Murphy 1996).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.3 Generalization Issues in Model Tuning and Evaluation, p. 174; the clinical measures go beyond the book).
- Altman & Bland 1994, BMJ 308:1552 (doi:10.1136/bmj.308.6943.1552), 309:102 (doi:10.1136/bmj.309.6947.102), 309:188 (doi:10.1136/bmj.309.6948.188).
- Hanley & McNeil 1982, Radiology 143:29–36, doi:10.1148/radiology.143.1.7063747.
- Gigerenzer & Hoffrage 1995, Psychological Review 102:684–704, doi:10.1037/0033-295X.102.4.684; Hoffrage et al. 2000, Science 290:2261–2262, doi:10.1126/science.290.5500.2261.
- Alberg et al. 2004, J Gen Intern Med 19:460–465, doi:10.1111/j.1525-1497.2004.30091.x; Leeflang et al. 2013, CMAJ 185:E537–E544, doi:10.1503/cmaj.121286.
- Van Calster et al. 2019, BMC Medicine 17:230, doi:10.1186/s12916-019-1466-7; Dawid 1982, doi:10.1080/01621459.1982.10477856; Guo et al. 2017, PMLR 70:1321–1330.
- Yerushalmy 1947, Public Health Reports 62:1432–1449 (PMID 20340527); Binney, Hyde & Bossuyt 2021, Ann Intern Med 174:401–407, doi:10.7326/M20-5028; Peirce 1884, Science 4:453–454, doi:10.1126/science.ns-4.93.453.b; Youden 1950, Cancer 3:32–35.
- Saito & Rehmsmeier 2015, PLOS ONE 10:e0118432, doi:10.1371/journal.pone.0118432.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.3-facts.md

