# Toy 5.3 facts packet: "Judging a Model" (cutoffs, confusion matrix, predictive values, ROC, calibration)

*v1.0 · 23 Dec 2026 · fact desk (Flame).* This file holds sources, not copy. Every fact below was checked
against the source named, on 23 Dec 2026, unless its confidence line says otherwise.

Companion packets: `toy-01-facts.md` (book record, F1.1) and `toy-1.4-1.5-1.6-facts.md`, which already
verifies **Brier 1950 (F6.1)**, **Dawid 1982 (F4.2)** and **Guo et al. 2017 (F4.1)**. Those are
cross-referenced here, not redone.

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part (abstract, PubMed record,
reference list). **Low / unverified**: widely repeated, but I could not check it. Those are collected at the
end. Abstracts and records marked "PubMed" were retrieved from PubMed; DOIs are given as links.

---

## 1. The companion textbook (Aggarwal, 2nd ed.), Chapter 5

**F1.1 Chapter 5 contents (2nd-ed numbering).** Titles and start pages copied from Springer's free
front-matter PDF (20 pages): https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 (downloaded with a
cookie redirect; read in full).

Chapter 5, "Teaching Deep Learners to Generalize", starts p. 165 (Chapter 6, "Radial Basis Function
Networks", starts p. 215).

| Section | Title as printed | Starts p. |
|---|---|---|
| 5.1 | Introduction | 165 |
| 5.1.1 | Example: Linear Regression | 166 |
| 5.1.2 | Example: Polynomial Regression | 167 |
| 5.2 | The Bias-Variance Trade-Off | 171 |
| **5.3** | **Generalization Issues in Model Tuning and Evaluation** | **174** |
| 5.3.1 | Evaluating with Hold-Out and Cross-Validation | 176 |
| 5.3.2 | Issues with Training at Scale | 177 |
| 5.3.3 | How to Detect Need to Collect More Data | 178 |
| 5.4 | Penalty-Based Regularization | 178 |
| 5.5 | Ensemble Methods | 182 |
| 5.6 | Early Stopping | 188 |
| 5.7 | Unsupervised Pretraining | 189 |
| 5.8 | Continuation and Curriculum Learning | 194 |
| 5.9 | Parameter Sharing | 196 |
| 5.10 | Regularization in Unsupervised Applications | 197 |
| 5.11 | Summary | 209 |
| 5.12 | Bibliographic Notes and Software Resources | 210 |
| 5.13 | Exercises | 211 |

- Other entries the toy might point to: **3.2.4 "Logistic Regression", p. 81** (a model that outputs a
  probability-like score, which is what the calibration view judges) and **3.2.5 "Comparison of Different
  Models", p. 82**.
- Confidence: high (titles and pages). Chapter bodies are paywalled; I did not read what 5.3 says.

**F1.2 No contents entry mentions the clinical measures.** I searched the full contents for precision,
recall, ROC, AUC, receiver operating, calibration, confusion matrix, sensitivity, specificity, accuracy and
evaluation. The only real hits are 5.3's title ("Model Tuning and Evaluation") and 5.3.1 ("Evaluating with
Hold-Out and Cross-Validation"). The other matches were false positives inside words ("Preprocessing",
"Parameter-Specific").
- So the toy's sensitivity, specificity, PPV, NPV, ROC/AUC and calibration need their own sources (the rest of
  this file). The book anchors the "how do we judge a model on data it hasn't seen" idea (5.3), not the
  clinical vocabulary.
- Confidence: high for the contents. Whether the chapter body mentions these terms is unchecked.

---

## 2. Sensitivity and specificity: Yerushalmy (1947) and the older history

**F2.1 Citation and author.** Yerushalmy, J. (1947). Statistical problems in assessing methods of medical
diagnosis, with special reference to X-ray techniques. *Public Health Reports* 62(40), 1432–1449 (3 October
1947, "Tuberculosis Control Issue No. 20"). PMID 20340527; JSTOR https://www.jstor.org/stable/4586294. No DOI.
- What I read: the full article in a JSTOR scan (open copy on James Hanley's McGill site,
  https://jhanley.biostat.mcgill.ca/anniversaries/ByTopic/Yerushalmy1947.pdf), pp. 1432–1449 plus the start
  of Neyman's discussion.
- Who he was, from the article itself: byline "JACOB YERUSHALMY, Ph. D."; footnote: "From Field Studies
  Section, Tuberculosis Control Division." The paper "and the discussion by Professor Neyman, which follows
  it, were presented before the Institute of Mathematical Statistics ... in San Diego, Calif., June 18,
  1947, while the author was visiting professor of biostatistics at the School of Public Health, University
  of California." *Public Health Reports* is the U.S. Public Health Service's journal, and the Division's
  chief signs himself "Medical Director", so "a statistician with the U.S. Public Health Service's
  tuberculosis program" is a fair description. The article never uses the word "statistician" about him.
- Confidence: high.

**F2.2 What he actually defined (his wording).** p. 1435: "The usual procedure is to determine for each of
the four techniques two measures:
1. A measure of sensitivity or the probability of correct diagnosis of 'positive' cases, and
2. A measure of specificity or the probability of correct diagnosis of 'negative' cases."
- Footnote 4: "By 'positive' cases are meant persons who have X-ray evidence suggestive of tuberculosis,
  and 'negative' cases refer to persons who have no such evidence."
- He also uses "false negatives" ("positive individuals who have been diagnosed 'negative'") and "false
  positives" ("negative individuals who have been diagnosed 'positive'"), p. 1433.
- Note his own framing: "The usual procedure". He presents the two measures as already standard, which
  fits F2.5.
- Confidence: high.

**F2.3 The study and the reader variability (numbers for a history drawer, all from the article).**
- Material: "Some 1,200 persons comprising the entire population of a Veterans' Administration institution
  were X-rayed consecutively on four different X-ray techniques", a 35-mm photofluorogram, a 4" x 10"
  stereophotofluorogram, a 14" x 17" paper negative and a conventional 14" x 17" celluloid film (p. 1435).
- Readers: "interpreted independently by five expert radiologists and chest specialists." After "a lapse of
  from 2 to 3 months" the celluloid films went round again for a second independent reading, giving "25 sets
  of independent interpretations" (p. 1435).
- Readers disagreed with each other: on the standard celluloid film, "the number of 'positives' selected from
  among the 1,256 films was as low as 50 for one reader and as high as 100 for another" (p. 1436).
- A reader disagreed with himself: reader N "missed on his first reading of the 14" x 17" celluloid films 22
  percent of those which he called positive for tuberculosis on the second reading of the same 14" x 17"
  celluloid films" (p. 1436).
- How it misleads: judged against his own reading of the standard film, reader N appeared to miss 27%, 30%
  and 24% of cases on the other three techniques. Yerushalmy shows this mostly measures the reader, not the
  machine: "no valid conclusions may be drawn from an analysis which fails to take into account the
  subjective errors of interpretation" (pp. 1436–1437).
- His fix, "group opinion": count a case positive if 3 or more of the 5 readers called it positive. There
  were 61 such cases, and "each of the test techniques missed the same number of films (10 percent)" (p. 1437).
- Conclusion: "none of the techniques, not even the 14" x 17" celluloid, is superior to any of the others"
  for case finding in mass surveys (Summary, p. 1449).
- A quotable line from the same issue, **but not by Yerushalmy**: the foreword by Francis J. Weber, "Medical
  Director, Chief, Tuberculosis Control Division" (end on p. 1432): "When, upon two readings of a series of
  films, few readers can be consistent with themselves or with others, further investigation of the causes
  of such variation is imperative." And: "Certainly, awareness of error is the threshold to correction."
- Confidence: high. **Commonly misstated:** the rounder figures often retold ("radiologists missed a third
  of positive films and disagreed with themselves a fifth of the time") are usually traced to Garland (1949,
  *Radiology*), which I did not read. Don't put them in Yerushalmy's mouth. His numbers are the ones above.

**F2.4 The companion study, Birkelo et al. (1947).** Birkelo, C. C., Chamberlain, W. E., Phelps, P. S.,
Schools, P. E., Zacks, D., & Yerushalmy, J. (1947). Tuberculosis case finding: a comparison of the
effectiveness of various roentgenographic and photofluorographic methods. *JAMA* 133(6), 359–366 (8 February
1947). DOI [10.1001/jama.1947.02880060001001](https://doi.org/10.1001/jama.1947.02880060001001); PMID 20281873.
- What I read: the PubMed record (title, pages; it lists only the first two authors) and Yerushalmy's
  footnote, which gives all six authors (Yerushalmy among them) and pages "359-365".
- Yerushalmy calls it "the main report of the study" and cites its p. 361 for the reader N figures in F2.3.
  So the reader N numbers originate in Birkelo et al.; I read them only as Yerushalmy reports them.
- Confidence: medium (JAMA text not read).

**F2.5 The terms are older than 1947.** Binney, N., Hyde, C., & Bossuyt, P. M. (2021). On the origin of
sensitivity and specificity. *Annals of Internal Medicine* 174(3), 401–407.
DOI [10.7326/M20-5028](https://doi.org/10.7326/M20-5028); PMID 33721534. Authors' full names per the PubMed record
(checked 23 Dec 2026 after GPT's v2 review caught a wrong first name on the page): Nicholas Binney, Christopher Hyde,
Patrick M. Bossuyt. Affiliations: Erasmus MC Rotterdam;
University of Exeter; University of Amsterdam.
- What I read: the abstract (PubMed). Full text paywalled.
- Abstract: "Although it is commonly said that the notions of sensitivity and specificity were first defined
  by Jacob Yerushalmy in 1947, the sensitivity and specificity of diagnostic tests have been assessed as far
  back as the early 1900s. These notions share a common origin with the development of serology. They were
  originally immunologic concepts, closely associated with the development of complement fixation reactions
  for syphilis."
- **This reverses the premise in the brief.** Binney et al. do not credit Yerushalmy with introducing the
  terms; they argue against that common claim.
- Safe framing for the history drawer: "Sensitivity and specificity began as words from early-1900s
  syphilis blood testing. In 1947 Jacob Yerushalmy, a Public Health Service statistician, set them out as two
  probabilities for judging chest X-ray readings, and that statistical framing is the one clinicians use
  today." (The last clause is a fair reading of F2.2 plus Binney's abstract, not a quote.)
- Confidence: medium-high (abstract only, but the abstract states the point directly).

---

## 3. The clinical definitions and why predictive values move (Altman & Bland, BMJ 1994)

All three are one-page "Statistics Notes". I read each on PMC's page image (scans of the printed BMJ page).

**F3.1 Sensitivity and specificity.** Altman, D. G., & Bland, J. M. (1994). Diagnostic tests 1: sensitivity
and specificity. *BMJ* 308(6943), 1552. DOI [10.1136/bmj.308.6943.1552](https://doi.org/10.1136/bmj.308.6943.1552);
PMC2540489 (https://pmc.ncbi.nlm.nih.gov/articles/PMC2540489/); PMID 8019315.
- "*Sensitivity* is the proportion of true positives that are correctly identified by the test."
  "*Specificity* is the proportion of true negatives that are correctly identified by the test."
- Worked example (liver scan vs. pathology, 344 patients): 231 true positives, 32 false positives, 27 false
  negatives, 54 true negatives. Sensitivity 231/258 = 0.90; specificity 54/86 = 0.63.
- Also: "In clinical practice, however, the test result is all that is known, so we want to know how good the
  test is at predicting abnormality."
- Confidence: high.

**F3.2 Predictive values depend on prevalence; the formula.** Altman, D. G., & Bland, J. M. (1994).
Diagnostic tests 2: predictive values. *BMJ* 309(6947), 102. DOI [10.1136/bmj.309.6947.102](https://doi.org/10.1136/bmj.309.6947.102);
PMC2540558; PMID 8038641.
- "*Positive predictive value* is the proportion of patients with positive test results who are correctly
  diagnosed." "*Negative predictive value* is the proportion of patients with negative test results who are
  correctly diagnosed."
- "The predictive values of a test in clinical practice depend critically on the prevalence of the
  abnormality in the patients being tested; this may well differ from the prevalence in a published study".
- Same test at a different prevalence: study prevalence 0.75; "where the prevalence of abnormality was 0·25 we
  would have a positive predictive value of 0·45 and a negative predictive value of 0·95. The rarer the
  abnormality the more sure we can be that a negative test indicates no abnormality, and the less sure that a
  positive result really indicates an abnormality. Predictive values observed in one study do not apply
  universally."
- The formulas, as printed:
  PPV = (sensitivity × prevalence) / [sensitivity × prevalence + (1 − specificity) × (1 − prevalence)]
  NPV = [specificity × (1 − prevalence)] / [(1 − sensitivity) × prevalence + specificity × (1 − prevalence)]
- "If the prevalence of the disease is very low, the positive predictive value will not be close to 1 even if
  both the sensitivity and specificity are high. Thus in screening the general population it is inevitable
  that many people with positive test results will be false positives."
- The Bayes link in their words: prevalence is "the prior probability of disease", and the predictive values
  "are the revised estimates of the same probability ... known as posterior probabilities."
- They also give the likelihood ratio, "sensitivity/(1−specificity)" (2.41 for the liver scan).
- **A printing slip to avoid copying:** the note prints "54/81=0·59" for the NPV. 54/81 is **0.67** (I zoomed
  the page image to confirm what is printed). Their 0.25-prevalence figures (0.45, 0.95) check out (my
  arithmetic: 0.445 and 0.947).
- Confidence: high.

**F3.3 ROC plots and the area under them.** Altman, D. G., & Bland, J. M. (1994). Diagnostic tests 3:
receiver operating characteristic plots. *BMJ* 309(6948), 188. DOI [10.1136/bmj.309.6948.188](https://doi.org/10.1136/bmj.309.6948.188);
PMC2540706; PMID 8044101.
- History line: "These plots were developed in the 1950s for evaluating radar signal detection. Only recently
  have they become commonly used in medicine."
- Construction: "obtained by calculating the sensitivity and specificity of every observed data value and
  plotting sensitivity against 1−specificity". A perfect test hugs "the left and top sides of the plot"; a
  useless one gives "a straight line from the bottom left corner to the top right corner."
- The area: "A global assessment of the performance of the test (sometimes called diagnostic accuracy) is
  given by the area under the receiver operating characteristic curve. This area is equal to the probability
  that a random person with the disease has a higher value of the measurement than a random person without the
  disease. (This probability is a half for an uninformative test—equivalent to tossing a coin.)"
- Choosing a cutoff: "The simple approach of minimising 'errors' (equivalent to maximising the sum of the
  sensitivity and specificity) is not necessarily best. Consideration needs to be given to the costs (not just
  financial) of false negative and false positive diagnoses and to the prevalence of the disease". For
  population cancer screening, the cutoff is set for "high sensitivity" at "the cost of many false positives
  (low specificity), who could then be eliminated by a further test."
- Their example is a graft-versus-host disease marker in bone-marrow transplant patients.
- Confidence: high. See F10.3 for a caution about the "(equivalent to ...)" parenthesis.

---

## 4. Natural frequencies (Gigerenzer & Hoffrage 1995, and after)

**F4.1 Citation and what I read.** Gigerenzer, G., & Hoffrage, U. (1995). How to improve Bayesian reasoning
without instruction: frequency formats. *Psychological Review* 102(4), 684–704.
DOI [10.1037/0033-295X.102.4.684](https://doi.org/10.1037/0033-295X.102.4.684).
- Read in full in an author-formatted copy (https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf). Its page
  numbers are not the journal's; I cite sections and tables. Table 1 checked on the rendered page image.
- Affiliations: Gigerenzer, University of Chicago; Hoffrage, Max Planck Institute for Psychological Research.
- Confidence: high.

**F4.2 What "natural sampling" and "frequency format" mean in the paper.**
- "The sequential acquisition of information by updating event frequencies without artificially fixing the
  marginal frequencies (e.g., of disease and no-disease cases) is what we refer to as natural sampling".
  Fixing groups in advance ("100 people with disease and a control group of 100 people without disease") "is
  not what we refer to as natural sampling."
- "Henceforth, when we use the term frequency format, we always refer to frequencies as defined by the
  natural sampling tree in Figure 1."
- Their teaching story: a physician has "seen 1,000 people, 10 of whom had the disease. Of those 10, 8 showed
  the symptom; of the 990 not afflicted, 95 did." She needs only "the number of cases that had both the
  symptom and the disease (here, 8) and the number of symptom cases (here, 8 + 95)."
- **Terminology note:** the phrase "natural frequencies" does not appear in the 1995 paper (I searched the
  text: 0 hits; "natural sampling" appears 15 times). The paper says "frequency formats" built by natural
  sampling. "Natural frequencies" is in the title of Hoffrage & Gigerenzer (1998) and is the term used in
  Hoffrage et al. (2000) (F4.4). Both names describe the same idea, so either is fine in copy. Just don't
  quote the 1995 paper as saying "natural frequencies".
- Confidence: high.

**F4.3 The mammography problem in both formats, and the result.**
- Standard probability format (Table 1): "The probability of breast cancer is 1% for women at age forty who
  participate in routine screening. If a woman has breast cancer, the probability is 80% that she will get a
  positive mammography. If a woman does not have breast cancer, the probability is 9.6% that she will also get
  a positive mammography."
- Standard frequency format (Table 1): "10 out of every 1,000 women at age forty who participate in routine
  screening have breast cancer. 8 of every 10 women with breast cancer will get a positive mammography. 95 out
  of every 990 women without breast cancer will also get a positive mammography." Asked as "___ out of ___".
- (Table 1 also has two "short menu" versions: "103 out of every 1,000 women ... get a positive mammography"
  and "8 out of every 1,000 ... have breast cancer *and* a positive mammography".)
- Answer: Eq. 1 gives (.01)(.80) / [(.01)(.80) + (.99)(.096)] = .078; in frequencies, 8/(8 + 95).
- Study 1 (60 University of Salzburg students, none familiar with Bayes' theorem, 15 problems each in two
  formats): "Frequency formats elicited a substantially higher proportion of Bayesian algorithms than
  probability formats: 46% in the standard menu and 50% in the short menu. Probability formats, in contrast,
  elicited 16% and 28%". Summary: "The standard probability format ... elicited 16% Bayesian algorithms. When
  information was presented in a frequency format, this proportion jumped to 46% in the standard menu and 50%
  in the short menu." These count "50% of all answers", under strict process-and-outcome criteria.
- On the mammography problem specifically (short frequency version): "43.3% of participants ... came up with a
  frequency estimate of 8 out of 103".
- Abstract: "statistically naive participants derived up to 50% of all inferences by Bayesian algorithms."
- Copy check: in this copy the in-text version of the problem prints "9.69%"; Table 1 and Eq. 1 use 9.6% /
  .096. Use 9.6%.
- Confidence: high.

**F4.4 Later work with physicians, and the 10,000 reference population.**
- Hoffrage, U., & Gigerenzer, G. (1998). Using natural frequencies to improve diagnostic inferences.
  *Academic Medicine* 73(5), 538–540. DOI [10.1097/00001888-199805000-00024](https://doi.org/10.1097/00001888-199805000-00024);
  PMID 9609869. Abstract (PubMed): 48 physicians in Munich and Düsseldorf, four tests; "When the information
  was presented as probabilities, the physicians correctly estimated the PPVs in only 10% of cases. When the
  same information was presented as natural frequencies, that percentage increased to 46%." Confidence: medium
  (abstract).
- Hoffrage, U., Lindsey, S., Hertwig, R., & Gigerenzer, G. (2000). Communicating statistical information.
  *Science* 290(5500), 2261–2262. DOI [10.1126/science.290.5500.2261](https://doi.org/10.1126/science.290.5500.2261);
  PMID 11188724. Read in full in a course-site reproduction of the Science text
  (https://jhanley.biostat.mcgill.ca/c607/ch04/Communicating_stat_info.html).
  - Reference population **10,000**: "out of every 10,000 people, 30 have colorectal cancer. Of these, 15 will
    have a positive hemoccult test. Out of the remaining 9970 people without colorectal cancer, 300 will still
    test positive." (Probability version: base rate 0.3%, sensitivity 50%, false-positive rate 3%.)
  - "Only 1 out of 24 physicians gave the correct answer when the statistical information was expressed in
    probabilities ... When it was presented in natural frequencies, 16 out of 24 other physicians gave the
    correct answer: 15 out of 315 (i.e., 5%)." (Source given: Hoffrage & Gigerenzer 1998.)
  - The four-step recipe ("Select a population and use the base rate ...") is printed in the piece and fits
    the toy's 1,000-cat clinic exactly.
  - Also there: the Harvard Medical School question (prevalence 1/1000, false positive rate 5%): "the most
    frequent estimate, 95% (given by 27 out of 60 participants), to the correct answer, 2% (given by 11 out of
    60 participants)", citing Casscells et al. 1978.
  - Confidence: high (full text, via a faithful reproduction; a scan also sits at pure.mpg.de).
- Note: 300 is the authors' rounding of 3% × 9,970 = 299.1.

---

## 5. Bayes' theorem as used for PPV

**F5.1 The working formula.** PPV = sens × prev / [sens × prev + (1 − spec) × (1 − prev)]. This is Bayes'
theorem with "disease" and "positive test" as the two events. Printed exactly this way by Altman & Bland
(F3.2), and as p(H|D) = p(H)p(D|H) / [p(H)p(D|H) + p(¬H)p(D|¬H)] by Gigerenzer & Hoffrage (F4.3, Eq. 1).
Confidence: high.

**F5.2 What Bayes's essay actually was.** Bayes, T. (1763). An essay towards solving a problem in the
doctrine of chances. By the late Rev. Mr. Bayes, F.R.S. communicated by Mr. Price, in a letter to John
Canton. *Philosophical Transactions of the Royal Society of London* 53, 370–418.
DOI [10.1098/rstl.1763.0053](https://doi.org/10.1098/rstl.1763.0053). Read on page images (JSTOR scan via
Zenodo, https://zenodo.org/records/1432246).
- It was published after Bayes's death, sent in by Richard Price (the title says so). Bayes died 17 April
  1761 (MacTutor biography, secondary).
- The problem it solves (p. 376): "*Given* the number of times in which an unknown event has happened and
  failed: *Required* the chance that the probability of its happening in a single trial lies somewhere between
  any two degrees of probability that can be named." That is inference about a single unknown rate, not a
  diagnostic-test formula.
- The nearest thing to our PPV calculation is Prop. 5 (p. 381): "If there be two subsequent events, the
  probability of the 2d b/N and the probability of both together P/N, and it being 1st discovered that the 2d
  event has happened, from hence I guess that the 1st event has also happened, the probability I am in the
  right is P/b." In toy terms: P(sick | positive) = (sick and positive) / (all positives), the 8/103 of F4.3.
  Gigerenzer & Hoffrage make the same link: their frequency equation "corresponds to Thomas Bayes' (1763)
  original 'Proposition 5'".
- Date note: volume 53 is dated 1763 but appeared in 1764 (SEP and MacTutor cite 1764; Crossref 1763). Both
  appear in citations.
- Confidence: high for the essay's text; medium for the death date.

**F5.3 Who wrote the general form.** The general discrete form we use (prior × likelihood, divided by the sum
over all causes) is usually credited to Laplace, who published a version in his 1774 memoir, apparently
independently of Bayes, and developed it in later work. I could not read a source that says this directly:
Stigler's 1986 translation and introduction (*Statistical Science* 1(3), 359–378, DOI
[10.1214/ss/1177013620](https://doi.org/10.1214/ss/1177013620)) was blocked, and the "independently" point
comes from a search summary of Edwards (1997). MacTutor says only that Laplace accepted Bayes's conclusions in
a 1781 memoir.
- Safe copy: "The rule is named after Thomas Bayes, whose essay was published after his death in 1763. The
  general form used today owes a great deal to Laplace." Avoid "Bayes wrote PPV = ..." and avoid dating the
  general form to 1763.
- Confidence: low-medium for the Laplace attribution (consistent with standard histories, not read here).

---

## 6. Vecchio (1966) and the term "predictive value"

**F6.1** Vecchio, T. J. (1966). Predictive value of a single diagnostic test in unselected populations. *New
England Journal of Medicine* 274(21), 1171–1173 (26 May 1966). DOI [10.1056/NEJM196605262742104](https://doi.org/10.1056/NEJM196605262742104);
PMID 5934954.
- What I read: the PubMed record only (no abstract). NEJM returned 403.
- Confirmed: the citation, and that "predictive value" is in the title in 1966. Not confirmed: what the paper
  says, any worked numbers, or that Vecchio coined the term (no source I found says he did).
- Safe copy: "By 1966 the term 'predictive value' was in the *New England Journal of Medicine* (Vecchio
  1966)." Don't claim he invented it or quote numbers from it.
- Confidence: high for the citation; unverified for content.

---

## 7. Accuracy depends on prevalence

**F7.1 Alberg et al. (2004).** Alberg, A. J., Park, J. W., Hager, B. W., Brock, M. V., & Diener-West, M.
(2004). The use of "overall accuracy" to evaluate the validity of screening or diagnostic tests. *Journal of
General Internal Medicine* 19(5 Pt 1), 460–465. DOI [10.1111/j.1525-1497.2004.30091.x](https://doi.org/10.1111/j.1525-1497.2004.30091.x);
PMC1492250; PMID 15109345. Read in full (PMC web page).
- Abstract: "Overall accuracy is the weighted average of a test's sensitivity and specificity, where
  sensitivity is weighted by prevalence and specificity is weighted by the complement of prevalence. Overall
  accuracy becomes particularly problematic as a measure of validity as 1) the difference between sensitivity
  and specificity increases and/or 2) the prevalence deviates away from 50%."
- Conclusion: "its dependence on prevalence renders it inferior to the careful and balanced consideration of
  sensitivity and specificity."
- Discussion: "Overall accuracy allows the relative importance of sensitivity and specificity to be
  arbitrarily determined by the prevalence of the outcome in the study population, artificially usurping the
  clinician's judgment".
- In formula form: accuracy = prev × sens + (1 − prev) × spec.
- They also write: "In theory, sensitivity and specificity represent intrinsic properties of a test. However,
  differences in sensitivity and specificity may also arise if the spectrum of disease severity between the
  study population and the target population differ." (Useful with section 8.)
- Confidence: high.

**F7.2 The first famous case: Finley's tornado forecasts (1884).** Sergeant John P. Finley's tornado
predictions were scored by percent correct. C. S. Peirce printed the counts in *Science*:
- Peirce, C. S. (1884). The numerical measure of the success of predictions. *Science* 4(93), 453–454 (14
  November 1884). DOI [10.1126/science.ns-4.93.453.b](https://doi.org/10.1126/science.ns-4.93.453.b) (an alias,
  10.1126/science.ns-4.93.453-a, also resolves). Read on the page image (Zenodo scan,
  https://zenodo.org/records/1448345).
- Quote (p. 454): "For Sergeant Finley's tornado-predictions, (aa)=28, (ab)=72, (ba)=23, (bb)=2,680. From these
  data, Mr. Gilbert finds i = 0.216, while my formula gives i = 0.523." Here (aa) = tornado predicted and
  tornado came; (ab) = predicted, none came; (ba) = not predicted, tornado came; (bb) = neither.
- My arithmetic from Peirce's counts: 2,803 forecasts; percent correct (28 + 2,680)/2,803 = **96.6%**; always
  saying "no tornado" scores 2,752/2,803 = **98.2%**, higher than Finley while never predicting a single tornado.
  Of Finley's 100 tornado warnings, 28 were followed by a tornado.
- That "always say no" point was made against Finley in 1884 (by G. K. Gilbert, per secondary accounts: the
  WWRP/WGNE Joint Working Group on Forecast Verification Research's page,
  https://jwgfvr.github.io/forecastverification, "98.2% accuracy could be
  had by merely forecasting 'no tornado'!", and Murphy 1996, below). I did not read Gilbert's paper.
- Murphy, A. H. (1996). The Finley affair: a signal event in the history of forecast verification. *Weather
  and Forecasting* 11(1), 3–20. DOI 10.1175/1520-0434(1996)011<0003:TFAASE>2.0.CO;2. Not read (blocked).
- Confidence: high for Peirce's counts and the arithmetic; medium for crediting the 98.2% argument to Gilbert.
- Why it fits the toy: it is the accuracy trap with a real dataset. With a rare condition, a model that says
  "healthy" to every cat looks very accurate.

**F7.3 The order of events, from Murphy (1996), read (added 23 Dec 2026 after GPT's review of the page).**
Murphy, A. H. (1996), cited above; read in a text-extractable copy
(https://www.spaceweather.gov/sites/default/files/images/u30/Murphy%2C%20A.H.%2C%201996%20-%20The%20Finely%20Affair.pdf).
- Finley's paper appeared "in July 1884"; Murphy's Table 3 builds the 2 × 2 table from Finley's Table 1
  ("Finley's paper contains no such contingency tables"): 28, 72, 23, 2680; "The overall value of iF (%) for
  Finley's tornado forecasts is 96.6%."
- Gilbert came first: "Only two months after the appearance of Finley (1884), a paper by G. K. Gilbert (Gilbert
  1884) was published in the same journal." He pointed out "that predictions of no tornadoes on all 2803
  occasions, a strategy that did not require ``any study of the meteorological record (p. 166),'' would yield a
  numerical value of the measure iF (%) equal to 98.2%".
- Peirce came after: "In November 1884, C. S. Peirce, a well-known logician and philosopher, published a short
  paper in Science (Peirce 1884), in which he proposed an alternative to Gilbert's and Finley's measures".
- So the 98.2% argument is Gilbert's (September 1884), not a reply to Peirce. This upgrades F7.2's "medium"
  on crediting Gilbert to high (via Murphy). The page's drawer was reordered to match.
- Confidence: high.

---

## 8. Sensitivity and specificity in real clinics are not always fixed

**F8.1 Ransohoff & Feinstein (1978): spectrum and bias.** Ransohoff, D. F., & Feinstein, A. R. (1978).
Problems of spectrum and bias in evaluating the efficacy of diagnostic tests. *NEJM* 299(17), 926–930.
DOI [10.1056/NEJM197810262991705](https://doi.org/10.1056/NEJM197810262991705); PMID 692598.
- What I read: the abstract (PubMed).
- "Unless an appropriately broad spectrum is chosen for the diseased and nondiseased patients who comprise the
  study population, the diagnostic test may receive falsely high values for its 'rule-in' and 'rule-out'
  performances. Unless the interpretation of the test and the establishment of the true diagnosis are done
  independently, bias may falsely elevate the test's efficacy." Their examples: carcinoembryonic antigen and
  nitro-blue tetrazolium tests, which looked good early and disappointed later.
- Confidence: medium-high (abstract).

**F8.2 Leeflang et al. (2013): variation with prevalence across 23 meta-analyses.** Leeflang, M. M. G.,
Rutjes, A. W. S., Reitsma, J. B., Hooft, L., & Bossuyt, P. M. M. (2013). Variation of a test's sensitivity and
specificity with disease prevalence. *CMAJ* 185(11), E537–E544. DOI [10.1503/cmaj.121286](https://doi.org/10.1503/cmaj.121286);
PMC3735771; PMID 23798453. Read in full (PMC web page).
- Data: "23 meta-analyses, each of which included 10–39 studies (416 total). The median prevalence per review
  ranged from 1% to 77%."
- Results: "Within a given review, a change in prevalence from the lowest to highest value resulted in a
  corresponding change in sensitivity or specificity from 0 to 40 percentage points. This effect was
  statistically significant (p < 0.05) for either sensitivity or specificity in 8 meta-analyses (35%).
  Overall, specificity tended to be lower with higher disease prevalence; there was no such systematic effect
  for sensitivity."
- The key caveat, in their words: "We do not and cannot claim that changes in prevalence cause differences in
  sensitivity and specificity. Because sensitivity is estimated in people with the disease of interest and
  specificity in people without the disease of interest, changing the relative number of people with and
  without the disease of interest should not introduce systematic differences."
- Mechanisms they list: patient spectrum, referral filters, reader expectation ("if one knows that the
  prevalence should be high, then one's intrinsic threshold may be lowered"), verification bias, an imperfect
  reference standard.
- On the usual assumption: "a test's sensitivity and specificity are commonly believed not to vary with
  disease prevalence."
- Confidence: high.

**F8.3 How to say it truthfully in the toy.** Suggested wording, supported by F8.1–F8.2:
> "In this toy, the prevalence control changes only the mix of sick and healthy cats. Each cat's score stays
> the same, so sensitivity and specificity stay put. That is what the arithmetic predicts when nothing else
> changes. In real clinics, the things that change the base rate (who gets referred, how sick they are, what
> the reader expects) often shift sensitivity and specificity too. Across 23 reviews of test studies,
> specificity tended to be lower where the condition was more common."
- Avoid: "prevalence changes sensitivity" (Leeflang say they cannot claim causation); "sensitivity falls when
  prevalence rises" (they found no systematic effect for sensitivity); "sensitivity and specificity are fixed
  properties of a test" stated without qualification.

---

## 9. ROC curves and the area under them

**F9.1 Hanley & McNeil (1982): what the area means.** Hanley, J. A., & McNeil, B. J. (1982). The meaning and
use of the area under a receiver operating characteristic (ROC) curve. *Radiology* 143(1), 29–36.
DOI [10.1148/radiology.143.1.7063747](https://doi.org/10.1148/radiology.143.1.7063747); PMID 7063747. Read in
full (journal scan, https://math.ucdavis.edu/~saito/data/roc/hanley-mcneil-auc.pdf; pp. 30–32 checked on page
images).
- Abstract: "the area represents the probability that a randomly chosen diseased subject is (correctly) rated or
  ranked with greater suspicion than a randomly chosen non-diseased subject. Moreover, this probability of a
  correct ranking is the same quantity that is estimated by the already well-studied nonparametric Wilcoxon
  statistic."
- p. 31: "the area under the curve can be thought of simply as measuring the probability of a correct ranking of
  a (normal, abnormal) pair", written "'True' area under ROC curve = θ = Prob(x_A > x_N)".
- The link is "the quantity calculated in the Wilcoxon or Mann-Whitney statistical test" (p. 30).
- Confidence: high.

**F9.2 Ties count half.** p. 31, the scoring rule for each (abnormal, normal) pair: S(x_A, x_N) = 1 if x_A >
x_N; "½ if x_A = x_N (discrete data only)"; 0 if x_A < x_N. W is the average of S over all n_A × n_N pairs.
"Since each comparison is scored as 1, ½, or 0, the average score W lies between 0 and 1".
- With ties scored ½, W "agrees exactly with the area under the ROC curve calculated by the trapezoidal rule"
  (p. 32; their CT example gives W = 0.893 from 109 patients, 51 abnormal and 58 normal).
- For the build: if the toy computes AUC by the trapezoid rule over its ROC points and counts tied scores as
  half, the "pick a random sick cat and a random healthy cat" explanation is exactly right, not approximately.
- Confidence: high.

**F9.3 Hanley & McNeil did not discover the interpretation.** They credit Green & Swets for the area = correct
two-choice probability result ("Green and Swets (6) showed that the area under the curve corresponds to the
probability of correctly identifying which of the two stimuli is 'noise' and which is 'signal plus noise'")
and "the more recent recognition by Bamber (8)" of the Wilcoxon/Mann-Whitney link. References as printed:
Green, D., & Swets, J. (1966). *Signal Detection Theory and Psychophysics*. Wiley, pp. 45–49. Bamber, D.
(1975). The area above the ordinal dominance graph and the area below the receiver operating graph. *Journal of
Mathematical Psychology* 12, 387–415. What Hanley & McNeil added was the meaning spelled out for radiology,
standard errors and sample-size guidance.
- Confidence: high (their own words and reference list).

**F9.4 Where the name comes from (only what I could source).**
- Altman & Bland (1994, F3.3): "These plots were developed in the 1950s for evaluating radar signal detection."
  (Read.)
- The 1954 signal-detection papers, citations confirmed via Crossref and Metz's (2008) reference list, texts
  not read:
  - Peterson, W. W., Birdsall, T. G., & Fox, W. C. (1954). The theory of signal detectability. *Transactions of
    the IRE Professional Group on Information Theory* 4(4), 171–212 (September 1954).
    DOI [10.1109/TIT.1954.1057460](https://doi.org/10.1109/TIT.1954.1057460).
  - Tanner, W. P., Jr., & Swets, J. A. (1954). A decision-making theory of visual detection. *Psychological
    Review* 61(6), 401–409. DOI [10.1037/h0058700](https://doi.org/10.1037/h0058700).
- Lusted brought it into medicine:
  - Lusted, L. B. (1960). Logical analysis in roentgen diagnosis. *Radiology* 74(2), 178–193.
    DOI [10.1148/74.2.178](https://doi.org/10.1148/74.2.178). Metadata only.
  - Lusted, L. B. (1971). Signal detectability and medical decision-making. *Science* 171(3977), 1217–1219 (26
    March 1971). DOI [10.1126/science.171.3977.1217](https://doi.org/10.1126/science.171.3977.1217); PMID
    5545199. Metadata only (no abstract).
  - Metz, C. E. (2008). ROC analysis in medical imaging: a tutorial review of the literature. *Radiological
    Physics and Technology* 1, 2–12. DOI 10.1007/s12194-007-0002-1. Abstract and reference list read (body
    paywalled); its history section cites Peterson et al. 1954, Tanner & Swets 1954, Lusted 1960, Lusted 1968
    and Lusted 1971.
- **Safest one-sentence history:** "The ROC curve comes from signal detection theory, worked out in the early
  1950s for radar and communication receivers and taken up in psychology the same decade; the radiologist Lee
  Lusted brought it into medical decision-making in the 1960s and 1970s."
- Confidence: medium (Altman & Bland read; the rest bibliographic).
- **Commonly misstated / unsourced:** "ROC curves were invented to grade radar operators after Pearl Harbor."
  I found no primary or scholarly source for the Pearl Harbor link. Wikipedia's WWII sentence carries a
  "citation needed" tag (search summary), and at least one historiography blog questions whether operators
  were ever scored this way. Who coined "receiver operating characteristic" is also not established here.
  Keep copy to "1950s radar signal detection".

**F9.5 ROC and precision-recall respond differently to class balance.** The ROC plot uses two within-group
rates (sensitivity and 1 − specificity), so changing only the mix of sick and healthy leaves it unchanged.
Precision (PPV) does change. Saito & Rehmsmeier (2015, F12.1): "The PRC plot shows the relationship between
precision and sensitivity, and its baseline moves with class distribution", and ROC plots on imbalanced data
"can be deceptive ... owing to an intuitive but wrong interpretation of specificity." Confidence: high.

---

## 10. Youden's J (and Peirce's i)

**F10.1 Youden (1950).** Youden, W. J. (1950). Index for rating diagnostic tests. *Cancer* 3(1), 32–35.
DOI [10.1002/1097-0142(1950)3:1<32::aid-cncr2820030106>3.0.co;2-3](https://doi.org/10.1002/1097-0142(1950)3:1%3C32::aid-cncr2820030106%3E3.0.co;2-3);
PMID 15405679.
- What I read: the PubMed record only. Wiley returned 403 to every route; Wikipedia marks the article free to
  read, so a browser may get it.
- J = sensitivity + specificity − 1, per secondary sources (e.g., Clinics 2025, PMC12538704: "J = se + sp −
  1, with a maximum value of 1"; Wikipedia). Youden's own wording and notation are not checked.
- Confidence: medium.

**F10.2 Peirce had the same index in 1884.** Peirce's i (F7.2), read on the page image (p. 453):
i = (aa)/[(aa) + (ba)] + (bb)/[(ab) + (bb)] − 1. With his labels, the first fraction is the hit rate on real
events (sensitivity) and the second is the correct-"no" rate on non-events (specificity). So Peirce's i is
Youden's J, 66 years earlier. He also wrote it as (aa)(bb) − (ab)(ba) over the product of the two event totals.
- His reasoning, in short: credit a method only for the share of questions it answers as if from knowledge,
  not from guessing "yes" at the right overall rate. In his words, a random guesser "may know *how often* he
  ought to answer 'yes;' but I give him no credit for that, because he is ignorant *when* he ought to answer
  'yes.'"
- He also proposed weighing the costs of mistakes ("let p be the profit, or saving, from predicting a tornado,
  and let l be the loss from every unfulfilled prediction"), which is the cost argument Altman & Bland make
  for choosing a cutoff (F3.3).
- Confidence: high.
- Meteorology names for the same score: Peirce skill score, Hanssen–Kuipers discriminant, true skill
  statistic (verification group page; secondary).

**F10.3 "Minimizing errors" is not the same as maximizing J unless prevalence is 50%.** Standard algebra
(mine): total errors = (number sick)(1 − sens) + (number healthy)(1 − spec). Minimizing that maximizes
prev × sens + (1 − prev) × spec, which is accuracy (F7.1). It matches maximizing sens + spec only when the two
groups are the same size. So Altman & Bland's parenthesis in F3.3 ("minimising 'errors' (equivalent to
maximising the sum of the sensitivity and specificity)") holds for error *rates* weighted equally, or at 50%
prevalence, not for raw error counts in a screening population.
- For the toy: a "best cutoff by Youden's J" button and a "fewest mistakes" button will disagree when the
  condition is rare. That's a true and teachable difference.
- Confidence: high (algebra).

---

## 11. Calibration in clinical prediction

**F11.1 Van Calster et al. (2019).** Van Calster, B., McLernon, D. J., van Smeden, M., Wynants, L., Steyerberg,
E. W., on behalf of the STRATOS Topic Group "Evaluating diagnostic tests and prediction models" (2019).
Calibration: the Achilles heel of predictive analytics. *BMC Medicine* 17, 230.
DOI [10.1186/s12916-019-1466-7](https://doi.org/10.1186/s12916-019-1466-7); PMC6912996; PMID 31842878. Read in
full (PMC web page).
- **Discrimination and calibration are different things.** "Algorithms (or risk prediction models) should give
  higher risk estimates for patients with the event than for patients without the event ('discrimination').
  Typically, discrimination is quantified using the area under the receiver operating characteristic curve
  (AUROC or AUC), also known as the concordance statistic or c-statistic." And: "It is often overlooked that
  estimated risks can be unreliable even when the algorithms have good discrimination. For example, risk
  estimates may be systematically too high for all patients". Calibration is "the agreement between the
  estimated and observed number of events".
- **A better AUC can still be the worse model.** QRISK2-2011 (AUC 0.771, well calibrated) vs NICE Framingham
  (AUC 0.776, overestimating risk): at the 20% threshold, QRISK2 "would select 110 per 1000 men aged between 35
  and 74 years", Framingham "almost twice as many (206 per 1000 men)". "This example illustrates that
  overestimation of risk leads to overtreatment."
- **A different outcome rate breaks calibration.** "When an algorithm is developed in a setting with a high
  disease incidence, it may systematically give overestimated risk estimates when used in a setting where the
  incidence is lower".
- **Calibration-in-the-large.** "the average predicted risk is compared with the overall event rate. When the
  average predicted risk is higher than the overall event rate, the algorithm overestimates risk in general."
- **Overfitting makes predictions too extreme.** "Overfitted predictions capture too much random noise in the
  development data. Thus, when validated on new data, an overfitted algorithm is expected to show lower
  discrimination performance and predicted risks that are too extreme – patients at high risk of the event tend
  to get overestimated risk predictions, whereas patients at low risk of the event tend to get underestimated
  risk predictions." A calibration slope below 1 "suggests that estimated risks are too extreme".
- **What a calibration curve shows.** "among patients with an estimated risk of 10%, 10 in 100 have or develop
  the event"; "A curve close to the diagonal indicates that predicted risks correspond well to observed
  proportions." They suggest "a minimum of 200 patients with and 200 patients without the event" for a precise
  curve.
- The "Achilles heel" label is their citation of Shah, Steyerberg & Kent (2018, *JAMA*), not their coinage.
- Confidence: high.

**F11.2 Cross-references (already verified).** Calibration's definition from forecasting: Dawid 1982
(toy-1.4-1.5-1.6 F4.2: "of those events to which he assigns a probability 30 percent, the long-run proportion
that actually occurs turns out to be 30 percent"). Modern neural networks are often overconfident: Guo et al.
2017 (F4.1 there). The Brier score: Brier 1950 (F6.1 there).
- **Brier form, again:** Brier's original sums over both outcomes and runs **0 to 2**. The common one-event form,
  mean of (p − y)², runs **0 to 1** and is exactly half of Brier's for two outcomes. If the toy shows a Brier
  score, say which form, or just use the 0–1 form and call it "the Brier score (one-outcome form)".

**F11.3 Steyerberg's *Clinical Prediction Models*.** Not checked (book). Van Calster et al. cite its 2009
edition as their ref 1, and Steyerberg is a co-author of F11.1, so F11.1 is enough.

**F11.4 Consistency note for the build (math, plus F11.1).** When the prevalence control changes only the
class mix and each class's score distribution stays fixed:
- unchanged: sensitivity, specificity, the ROC curve, AUC, Youden's J;
- changed: PPV, NPV, accuracy, the precision-recall curve;
- **also changed: calibration.** A score that matched the observed rate at one base rate will overestimate
  risk at a lower base rate and underestimate it at a higher one (Van Calster's "developed in a setting with a
  high disease incidence" point). If the calibration view stays fixed while prevalence moves, the page would be
  showing something untrue. Either recompute it, or say the calibration view is for the clinic's original
  base rate.

---

## 12. Machine-learning names for the same quantities

**F12.1** Saito, T., & Rehmsmeier, M. (2015). The precision-recall plot is more informative than the ROC plot
when evaluating binary classifiers on imbalanced datasets. *PLOS ONE* 10(3), e0118432.
DOI [10.1371/journal.pone.0118432](https://doi.org/10.1371/journal.pone.0118432); PMC4349800. Read in full.
- "Sensitivity is equivalent to true positive rate (TPR) and recall (REC), and specificity is equivalent to
  1—false positive rate (FPR). ... Precision is also equivalent to positive predictive value (PPV)."
- Their toy example: accuracy is 0.6 on both a balanced and an imbalanced dataset, while "precision (PREC/PPV)
  indicates that the performance of the classifier is fine on the balanced (0.6) but relatively poor on the
  imbalanced dataset (0.33)."
- Confidence: high. (Davis & Goadrich 2006, ICML, is in their reference list; not read.)
- Name table for the toy: sensitivity = recall = true positive rate; specificity = true negative rate =
  1 − false positive rate; PPV = precision. NPV has no common ML nickname.

---

## 13. Eddy (1982): the "95 of 100 physicians" story

**F13.1** Eddy, D. M. (1982). Probabilistic reasoning in clinical medicine: problems and opportunities. In D.
Kahneman, P. Slovic & A. Tversky (eds.), *Judgment under Uncertainty: Heuristics and Biases*, pp. 249–267.
Cambridge University Press. (Chapter 18.)
- What I read: **not the chapter** (paywalled; no open copy found). Only secondary reports:
  - Gigerenzer & Hoffrage 1995 (read): "Eddy (1982) reported that 95 out of 100 physicians estimated the
    posterior probability p(cancer|positive) to be between 70% and 80%, rather than 7.8%." Their problem is
    "adapted from Eddy, 1982", with 80% sensitivity.
  - Hoffrage et al. 2000 (read): "In a study requiring interpretation of mammography outcomes (3), almost all
    physicians confused the sensitivity of the test ... with its positive predictive value", ref 3 = Eddy 1982.
  - Search-summary-level accounts (not read in full) describe it as "informal", give the sensitivity as about
    79% (not 80%), the typical answer as "about 75%", and the correct answer as 7.7%.
- How solid: the core (most physicians answered near the sensitivity, roughly ten times too high) is
  consistently reported by careful secondary sources. The details are loose: "70–80%" vs "about 75%", 79% vs
  80% sensitivity, 7.7% vs 7.8%, and no described sampling method.
- Safe copy: "In a well-known informal survey reported by David Eddy (1982), most physicians (about 95 of 100)
  answered close to the test's sensitivity, around ten times the correct value." Don't call it a study of 100
  randomly chosen doctors, don't print one exact number as Eddy's, and use the Gigerenzer & Hoffrage version
  (1%, 80%, 9.6%, answer 7.8%) when you need exact figures, cited to them.
- Confidence: medium-low.

---

## 14. Numbers worth getting right

- **Mammography (Gigerenzer & Hoffrage):** 1%, 80%, 9.6% → PPV 0.078 (7.8%); in frequencies 8 of 103.
- **Colorectal (Hoffrage et al. 2000):** 30 of 10,000; 15 of the 30 test positive; 300 of 9,970 false
  positives → 15 of 315 ≈ 5% (4.8%).
- **Altman & Bland liver scan:** sens 0.90 (231/258), spec 0.63 (54/86), PPV 0.88 (231/263), **NPV 0.67
  (54/81), not the printed 0.59**; at prevalence 0.25, PPV 0.45 and NPV 0.95.
- **Finley 1884:** 2,803 forecasts; 96.6% correct; always-"no" 98.2%; Peirce's i (= Youden's J) 0.523;
  Gilbert's score 0.216.
- **Hanley & McNeil CT example:** W = AUC = 0.893 (109 patients); ties count ½.
- **Leeflang 2013:** 23 meta-analyses, 416 studies, prevalence medians 1%–77%; changes of 0–40 percentage points
  within reviews; significant in 8 of 23 (35%); specificity lower at higher prevalence, no systematic effect
  for sensitivity.
- **Gigerenzer & Hoffrage Study 1:** Bayesian answers 16% (standard probability) → 46% (standard frequency);
  28% → 50% in the short menus; 60 students.
- **Hoffrage & Gigerenzer 1998:** physicians right in 10% of cases with probabilities, 46% with natural
  frequencies (48 physicians).
- **Brier:** 0–2 original, 0–1 common form.
- **Yerushalmy 1947:** about 1,200 people, 5 readers, 4 film techniques; 50 vs 100 "positives" among 1,256
  standard films; reader N missed 22% of his own later positives; group opinion 61 positives, each technique
  missed 10%.

---

## Commonly misstated, in one place (the copy avoids these)

1. "Yerushalmy invented sensitivity and specificity in 1947." (Binney et al. 2021 trace them to early-1900s
   serology; Yerushalmy himself calls the two measures "the usual procedure". He gave the probability framing
   used in diagnostics.)
2. Garland's "a third missed, a fifth self-disagreement" figures attributed to Yerushalmy, or Weber's foreword
   quoted as Yerushalmy's.
3. "Predictive values are properties of the test." (They depend on prevalence; Altman & Bland: "Predictive
   values observed in one study do not apply universally.")
4. "Sensitivity and specificity never change with prevalence" or, the reverse, "prevalence changes
   sensitivity." (Pure mixing leaves them alone; in practice spectrum and referral often move them, especially
   specificity; no causal claim.)
5. "Accuracy tells you how good a test is." (Accuracy is prevalence-weighted; always-"no" beat Finley,
   98.2% to 96.6%.)
6. "The 1995 Gigerenzer & Hoffrage paper introduced 'natural frequencies'." (It says "frequency formats" and
   "natural sampling"; the "natural frequencies" label is in their 1998 and 2000 papers.)
7. The standard frequency format mislabeled as the "short" format. ("10 of 1,000 / 8 of 10 / 95 of 990" is the
   *standard* frequency format in Table 1.)
8. "Bayes wrote the PPV formula" or "Bayes's theorem in its modern form dates from 1763." (Bayes's essay
   solves a binomial-rate problem; Prop. 5 is the conditional-probability step; the general form owes much to
   Laplace.)
9. "Vecchio coined 'predictive value'." (Unverified; only the 1966 title is confirmed.)
10. "Hanley & McNeil discovered that AUC equals the chance of ranking a sick case above a healthy one."
    (Green & Swets 1966 and Bamber 1975; Hanley & McNeil explained and popularized it, and gave standard
    errors.)
11. AUC as "the probability the model is right" or "accuracy". (It is a ranking probability for random
    sick/healthy pairs, with ties counted half. Altman & Bland note it is "sometimes called diagnostic
    accuracy", which is part of the confusion.)
12. "ROC curves were invented to grade radar operators after Pearl Harbor." (No source found; say "developed
    in the 1950s for evaluating radar signal detection".)
13. "Youden invented J in 1950." (Peirce published the same index in *Science* in 1884.)
14. "The Youden-optimal cutoff makes the fewest mistakes." (Only at 50% prevalence.)
15. "A high AUC means the risk numbers can be trusted." (Discrimination ≠ calibration; Van Calster's QRISK2
    vs Framingham example.)
16. "Calibration survives a change of setting." (A different outcome rate shifts calibration-in-the-large;
    overfitting makes predictions too extreme.)
17. Brier score "0 to 1" stated as Brier's own. (His runs 0 to 2.)
18. Eddy's survey retold as a formal study of 100 doctors with one exact answer.
19. Quoting Altman & Bland's printed NPV "0.59" for 54/81. (It is 0.67.)
20. Aggarwal cited as a source for sensitivity, specificity, ROC or calibration. (No contents entry covers
    them; cite the clinical sources.)

## Could not verify (do not publish without a further check)

- First names that PubMed gives only as initials (Altman D. G., Bland J. M., Hanley J. A., McNeil B. J.,
  Ransohoff D. F., Feinstein A. R.; Green, Swets, Bamber; Van Calster B.; Hoffrage's co-authors): the page uses
  surnames in prose and initials in the references. Verified full names: Anthony J. Alberg, Mariska M. G. Leeflang,
  Takaya Saito, Marc Rehmsmeier, Nicholas Binney (PubMed records).

- Binney et al. 2021 full text (abstract only): which early-1900s authors first used the terms, and their
  exact account of Yerushalmy's role.
- Birkelo et al. 1947 JAMA text (reader-variability figures read only as Yerushalmy reports them).
- Garland 1949 (*Radiology*) and its often-quoted miss and self-disagreement rates.
- Vecchio 1966 content and any worked example; who first used "predictive value".
- Youden 1950 in his own words (Wiley blocked); whether he cited Peirce (almost certainly not, but unchecked).
- Gilbert 1884 (*American Meteorological Journal* 1, 166–172) and Murphy 1996: the 98.2% argument's original
  wording and author.
- Peterson, Birdsall & Fox 1954 and Tanner & Swets 1954 texts; who coined "receiver operating
  characteristic"; any WWII radar-operator origin story.
- Lusted 1960 and 1971 contents (metadata only), including whether the 1960 paper re-plotted the 1947
  chest-film reader data as an ROC-like curve (I have seen this suggested; not confirmed).
- Laplace's role in the general form of Bayes' theorem (Stigler 1986 and Edwards 1997 not read).
- Eddy 1982 chapter: exact numbers, wording and sampling method.
- Steyerberg, *Clinical Prediction Models* (not checked).
- Davis & Goadrich 2006 (cited by Saito & Rehmsmeier; not read).
- Aggarwal chapter bodies, including what §5.3 says about evaluation.
