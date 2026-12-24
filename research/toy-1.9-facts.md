# Toy 1.9 facts packet: "Draw a Digit"

*v1.0 · 23 Dec 2026 · fact desk (Flame).*

*This file holds sources, not copy. Every fact below was checked against the source named, on 23 Dec 2026,
unless its confidence line says otherwise. The original MNIST page and some early pages were read through
web.archive.org, which is said each time.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part. **Low / unverified**:
widely repeated, but I could not check it. Those are collected at the end.

**Already verified before this packet (not redone, cited where useful).** The UCI files' own
documentation (optdigits.names, readme): 43 people, 30 for training and a different 13 for test; 3,823
training and 1,797 test images; 32×32 bitmaps counted in 4×4 blocks to 8×8 integers 0..16; NIST
preprocessing (NISTIR 5469). scikit-learn's `load_digits` is byte-identical to `optdigits.tes`.

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

**F1.1 Bibliographic record.** Charu C. Aggarwal, *Neural Networks and Deep Learning: A Textbook*,
2nd edition. Springer Cham, 2023. DOI [10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0).
Same record as `toy-01-facts.md` F1.1.
- Confidence: high.

**F1.2 Where this toy's ideas live in the book (2nd-ed numbering).** Numbers, titles and start pages
come from Springer's free front-matter PDF, which prints the full contents:
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1

| Toy idea | Chapter | Section (title as printed) | Starts p. |
|---|---|---|---|
| MNIST | 1 "An Introduction to Neural Networks" (pp. 1–27), [DOI …_1](https://doi.org/10.1007/978-3-031-29642-0_1) | 1.7 Two Notable Benchmarks; 1.7.1 The MNIST Database of Handwritten Digits | 21; 21 |
| ImageNet (the neighbor) | 1 | 1.7.2 The ImageNet Database | 22 |
| Ten scores that sum to one | 1 | 1.3.2 Softmax Activation Function | 12 |
| How wrong a guess is | 1 | 1.3.3 Common Loss Functions | 13 |
| A hidden layer | 1 | 1.4 Multilayer Neural Networks; 1.4.1 The Multilayer Network as a Computational Graph | 13; 15 |
| Softmax classifier for many classes | 3 "Machine Learning with Shallow Neural Networks" (pp. 73–117) | 3.3 Neural Architectures for Multiclass Models; 3.3.3 Multinomial Logistic Regression (Softmax Classifier) | 84; 86 |
| Working on new writers | 5 "Teaching Deep Learners to Generalize" (starts p. 165) | 5.3 Generalization Issues in Model Tuning and Evaluation | 174 |
| Convolutional nets (LeNet's family) | 9 "Convolutional Neural Networks" (starts p. 305), [DOI …_9](https://doi.org/10.1007/978-3-031-29642-0_9) | 9.1.1 Historical Perspective and Biological Inspiration; 9.4 Case Studies of Convolutional Architectures | 305; 326 |

- Notes: the contents list no section titled "LeNet". The named case studies in 9.4 begin with 9.4.1
  AlexNet (p. 327). Section 8.7.10 "Handwriting Recognition" (p. 301) sits in Chapter 8, the recurrent
  networks chapter; I saw only its title.
- Confidence: high for numbers, titles and pages. I read the contents, not the chapter bodies
  (paywalled), so what 1.7.1 says about MNIST is not checked.
- **Commonly misstated:** 1st-edition numbers (2018, DOI 10.1007/978-3-319-94463-0). From the 1st
  edition's free front matter (https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1): MNIST is
  1.8.1 (p. 46), ImageNet 1.8.2 (p. 47), multilayer networks 1.2.2 (p. 17), the softmax classifier
  2.3.3 (p. 68). Use only the 2nd-ed numbers above.

---

## 2. MNIST, as its own page describes it

**F2.1 The page, and where to read it now.** The page was http://yann.lecun.com/exdb/mnist/. On 23 Dec
2026 that live URL returns an empty Apache directory listing ("Index of /exdb/mnist"), so the page itself
is no longer served. I read it through the Internet Archive:
- 30 Dec 2019 capture: https://web.archive.org/web/20191230150738/http://yann.lecun.com/exdb/mnist/
- Earliest capture, 2 Feb 1999, when it lived at AT&T:
  https://web.archive.org/web/19990202155147/http://www.research.att.com/~yann/ocr/mnist/
- The 1998 paper (F3.5) gave the AT&T address: "http://www.research.att.com/~yann/ocr/mnist".
- Confidence: high.

**F2.2 Creators as listed, and how the byline changed.**
- 2019 capture, title bar: "MNIST handwritten digit database, Yann LeCun, Corinna Cortes and Chris
  Burges". Byline: "Yann LeCun, Courant Institute, NYU / Corinna Cortes, Google Labs, New York /
  Christopher J.C. Burges, Microsoft Research, Redmond".
- 1999 and 2001 captures: "Yann LeCun, AT&T Labs-Research" only. Feb 2005 capture: "Yann LeCun, NEC
  Research Institute". Cortes appears by the 31 Dec 2007 capture; Burges is absent on 14 Jan 2012 and
  present by 31 May 2013.
- The affiliations on the page are the creators' later jobs. MNIST was made at AT&T Bell Labs (F3.3).
- Confidence: high.

**F2.3 Size and format.**
- Quote: "The MNIST database of handwritten digits, available from this page, has a training set of
  60,000 examples, and a test set of 10,000 examples. It is a subset of a larger set available from NIST.
  The digits have been size-normalized and centered in a fixed-size image."
- File format section: "number of rows" 28, "number of columns" 28, and "Pixel values are 0 to 255. 0
  means background (white), 255 means foreground (black)."
- Confidence: high.

**F2.4 How the digits were normalized.**
- Quote: "The original black and white (bilevel) images from NIST were size normalized to fit in a 20x20
  pixel box while preserving their aspect ratio. The resulting images contain grey levels as a result of
  the anti-aliasing technique used by the normalization algorithm. the images were centered in a 28x28
  image by computing the center of mass of the pixels, and translating the image so as to position this
  point at the center of the 28x28 field." [sic, lower-case "the"]
- Confidence: high.
- **Commonly misstated:** "MNIST digits are 28×28." The frame is 28×28; the digit itself was scaled to fit
  a 20×20 box inside it. The 1998 paper says the same: "at most 20x20 pixels centered in a 28x28 field."

**F2.5 Where the digits came from, in the page's words.**
- Quote: "The MNIST database was constructed from NIST's Special Database 3 and Special Database 1 which
  contain binary images of handwritten digits. NIST originally designated SD-3 as their training set and
  SD-1 as their test set. However, SD-3 is much cleaner and easier to recognize than SD-1. The reason for
  this can be found on the fact that SD-3 was collected among Census Bureau employees, while SD-1 was
  collected among high-school students. Drawing sensible conclusions from learning experiments requires
  that the result be independent of the choice of training set and test among the complete set of
  samples. Therefore it was necessary to build a new database by mixing NIST's datasets."
- The label "SD-1" is wrong by NIST's own numbering: the high-school test set was released as NIST
  Special Database 7, also called Test Data 1 (F4.1, F5.2).
- Confidence: high for the quote.

**F2.6 The split, and the writers.**
- Quote: "The MNIST training set is composed of 30,000 patterns from SD-3 and 30,000 patterns from SD-1.
  Our test set was composed of 5,000 patterns from SD-3 and 5,000 patterns from SD-1. The 60,000 pattern
  training set contained examples from approximately 250 writers. We made sure that the sets of writers
  of the training set and test set were disjoint."
- Quote: "SD-1 contains 58,527 digit images written by 500 different writers. … We then split SD-1 in
  two: characters written by the first 250 writers went into our new training set. The remaining 250
  writers were placed in our test set. Thus we had two sets with nearly 30,000 examples each. The new
  training set was completed with enough examples from SD-3, starting at pattern # 0, to make a full set
  of 60,000 training patterns. Similarly, the new test set was completed with SD-3 examples starting at
  pattern # 35,000 to make a full set with 60,000 test patterns. Only a subset of 10,000 test images
  (5,000 from SD-1 and 5,000 from SD-3) is available on this site."
- Disjoint writers: confirmed by QMNIST's per-image metadata (F5.4).
- "Approximately 250 writers" undercounts. QMNIST's metadata gives 539 writers in the 60,000 training
  images: 250 high-school students and 289 Census Bureau writers (F5.4). The page's 250 looks like the
  high-school half only.
- The high-school set holds 58,646 digits, not 58,527 (NIST's own 1992 count, F4.3; QMNIST agrees).
- Confidence: high for the quotes; the corrected counts are in F4.3 and F5.4.

**F2.7 The page's sentence about the order of the test set is backwards.**
- The page says: "The first 5000 examples of the test set are taken from the original NIST training set.
  The last 5000 are taken from the original NIST test set. The first 5000 are cleaner and easier than the
  last 5000."
- QMNIST traced every test digit to its NIST source and found the reverse: "The first 5001 images of the
  MNIST test set seem randomly picked from those written by writers #2350-#2599, all high school
  students. The next 4999 images are the consecutive NIST images #35,000-#39,998, in this order, written
  by only 48 Census Bureau employees, writers #326-#373" (Yadav & Bottou 2019, §2.3).
- Fact-desk check: QMNIST's test images match the distributed MNIST test file image by image, in order
  (F5.4), so its metadata applies. In it, items 1–5,001 are all from the high-school partition and items
  5,002–10,000 are all from a Census partition.
- Confidence: high that the page's sentence is contradicted by the matched metadata.

**F2.8 License.** No license or terms of use appear on the page. I searched the 2019 capture's text for
"license" and "copyright" and found neither.
- Confidence: high for the absence on that capture. If the toy ever shows MNIST images, the license needs
  its own primary source first (labels on mirrors are not that).

**Section 2, commonly misstated:** "MNIST was written by high-school students" (about half; the rest are
Census Bureau writers). "250 people wrote MNIST" (539 in training, 297 in the test file, 836 in all, F5.4).
"The first half of the test set is the clean half" (reversed, F2.7). "SD-1 is the high-school set" (NIST
calls it SD-7 / Test Data 1). "The page says who made it, so they were at NYU, Google and Microsoft"
(those are later affiliations; it was made at AT&T Bell Labs).

---

## 3. Where MNIST was made, first described, and named

**F3.1 First publication.** Bottou, L., Cortes, C., Denker, J. S., Drucker, H., Guyon, I., Jackel, L. D.,
LeCun, Y., Muller, U. A., Säckinger, E., Simard, P., & Vapnik, V. (1994). Comparison of classifier
methods: a case study in handwritten digit recognition. *Proceedings of the 12th IAPR International
Conference on Pattern Recognition*, Conference B, vol. 2, pp. 77–82, Jerusalem, October 1994.
DOI [10.1109/ICPR.1994.576879](https://doi.org/10.1109/ICPR.1994.576879). Open scan from Bottou's site:
http://leon.bottou.org/publications/pdf/icpr-1994.pdf
- QMNIST on its place in time: "Although this was the first paper mentioning MNIST, the creation of the
  dataset predates this benchmarking effort by several months." Footnote 2: "When LB joined this effort
  during the summer 1994, the MNIST dataset was already ready."
- Confidence: high (Crossref record, scan read page by page). The IEEE record's dates "09-13 October
  1994" came from a search snippet only.

**F3.2 The name: "Modified NIST".**
- ICPR 1994, section heading: "2.4: Modified NIST (MNIST) training and test sets", ending "In this paper,
  we will call them the MNIST data."
- LeCun et al. 1998, §III.A, "Database: the Modified NIST set": "The resulting database was called the
  Modified NIST, or MNIST, dataset."
- Confidence: high.

**F3.3 Where the creators worked: AT&T Bell Laboratories, Holmdel, New Jersey.**
- ICPR 1994 byline: "AT&T Bell Laboratories, Holmdel, NJ 07733" (Bottou also at Neuristique, Paris;
  Müller at the Swiss Federal Institute of Technology, Zürich).
- The introduction: "At AT&T Bell Laboratories we have developed a suite of classifier algorithms."
- Burges is not an author of that paper. NIST's 1992 conference report lists him on its organizing
  committee as "Dr. Christopher J. C. Burges, AT&T Bell Laboratories" (NISTIR 4912, §2.1).
- QMNIST names the three creators: "One of the objectives of LeCun, Cortes, and Burges was to create a
  dataset with similarly distributed training and test sets." Its acknowledgments thank "Larry Jackel for
  instigating the whole MNIST project".
- By 1998 the lab was AT&T Labs-Research: "The authors are with the Speech and Image Processing Services
  Research Laboratory, AT&T Labs-Research, 100 Schulz Drive Red Bank, NJ 07701" (Bengio at Université de
  Montréal). LeCun's own bio (http://yann.lecun.com/ex/bio.html): "Shortly after AT&T's second breakup in
  1996, he became head of the Image Processing Research Department".
- Safe copy: "made at AT&T Bell Labs in New Jersey in 1994 by Yann LeCun, Corinna Cortes and Christopher
  Burges."
- Confidence: high.

**F3.4 When.** Created in 1994 (F3.1). QMNIST's reference note on the MNIST page: "MNIST was created in
1994 and released in 1998." The earliest archived copy of the download page is from 2 Feb 1999.
- Confidence: high for 1994; medium for the 1998 release (QMNIST's statement, consistent with the archive).

**F3.5 The 1998 paper and its description of MNIST.** LeCun, Y., Bottou, L., Bengio, Y., & Haffner, P.
(1998). Gradient-based learning applied to document recognition. *Proceedings of the IEEE*, 86(11),
2278–2324. DOI [10.1109/5.726791](https://doi.org/10.1109/5.726791).
- Open copies: http://yann.lecun.com/exdb/publis/pdf/lecun-98.pdf (live; its text layer is scrambled) and
  http://vision.stanford.edu/cs598_spring07/papers/Lecun98.pdf (same preprint, "PROC. OF THE IEEE,
  NOVEMBER 1998"). I read the Stanford copy, and the abstract from a rendered image of its first page.
- §III.A repeats the SD-3/SD-1 account of F2.5 nearly word for word, including "SD-1 contains 58,527
  digit images written by 500 different writers."
- It describes three versions: the "regular database" (centered by center of mass in 28×28), a
  "deslanted database" (deslanted and cropped to 20×20) and, "used in some early experiments", 16×16.
  Quote: "The regular database (60,000 training examples, 10,000 test examples size-normalized to 20x20,
  and centered by center of mass in 28x28 fields) is available at
  http://www.research.att.com/~yann/ocr/mnist".
- It does not contain the page's "approximately 250 writers" or "disjoint" sentences.
- Confidence: high.

**F3.6 The 1998 abstract's sentence about checks.** Quote: "A Graph Transformer Network for reading bank
check is also described. It uses Convolutional Neural Network character recognizers combined with global
training techniques to provides record accuracy on business and personal checks. It is deployed
commercially and reads several million checks per day." [sic, "bank check", "to provides"]
- Confidence: high. See section 8 for how the paper's own numbers vary.

**Section 3, commonly misstated:** "MNIST stands for Mixed NIST" (both primary sources say "Modified
NIST"). "MNIST was created in 1998" (1994; the 1998 paper made it famous). "Made at NYU / Google /
Microsoft" (AT&T Bell Labs). "LeCun made MNIST alone" (the page and QMNIST credit LeCun, Cortes and
Burges; QMNIST credits Jackel with starting the project).

---

## 4. NIST's digits: two kinds of writers (history-drawer material)

**F4.1 The NIST databases behind MNIST.** From NIST's SD-19 User's Guide, 1st edition text (Grother &
Hanaoka; reissued 13 Sep 2016), Table 1 "Previous NIST Handprint Databases":
https://s3.amazonaws.com/nist-srd/SD19/1stEditionUserGuide.pdf

| NIST name | Date | What it holds | Writers |
|---|---|---|---|
| Special Database 1 (HWDB) | May 1990 | Whole forms and field images, no cut-out characters | 2,100 Census field workers (partitions hsf_0–3) |
| Special Database 3 (HWSC) | Feb 1992 | Cut-out, checked characters from those same 2,100 forms | same 2,100 |
| Special Database 7 (TST1), "aka Test Data 1" | Apr 1992 | Cut-out characters from 500 more forms (partition hsf_4) | 500 high-school students |
| Special Database 19 | 1995 (2nd ed. 2016) | All of the above and more | about 3,600 writers (NIST's page) |

- Quote: "Special Database 1 [1] contains the isolated field images of the 2100 HSF pages of the hsf
  {0,1,2,3} partitions, but it omits the segmented characters which first appeared on Special Database 3
  [2]. … Special Database 3 was released as the official training materials for the First Census OCR
  Systems Conference (see section 5). The writers of the SD3 partitions were Census Bureau field personnel
  stationed throughout the United States. Those segmented characters were followed by the unclassed
  characters of the hsf 4 partition which were released as the testing materials for the conference as
  Special Database 7 [3] CD. Those images were obtained from a further 500 HSF forms completed by high
  school students in Bethesda, Maryland."
- SD-19 "contains all the data of Special Databases 3 and 7 which it supersedes."
- NIST's SD-19 page (https://www.nist.gov/srd/nist-special-database-19): "It publishes Handprinted Sample
  Forms from 3600 writers, 810,000 character images isolated from their forms".
- QMNIST's reference note gives the same years: "SD1 was released in 1990, SD3 and SD7 in 1992, SD19 in
  1995, SD19 2nd edition in 2016."
- Confidence: high.

**F4.2 Who wrote SD-3: Census field workers, during the 1990 census.**
- NISTIR 4912, §2.3: "The forms for SD3 were filled out and returned by 2100 of 3400 permanent Census field
  workers as part of the 1990 Census program."
- SD-19 1st ed.: "Census Bureau field personnel stationed throughout the United States."
- **Conflict inside NIST's own guides.** The 2nd-edition guide (Aug 2016,
  https://s3.amazonaws.com/nist-srd/SD19/sd19_users_guide_edition_2.pdf) says "all those of partitions
  hsf_{0,1,2,3,6,7,8} were obtained from Census Bureau employees in Suitland, Maryland." The 1st edition
  puts Suitland only on hsf_6–8 (and the last 71 forms of hsf_5). Prefer the 1992 report and the 1st
  edition for SD-3.
- MNIST's Census digits come from partition hsf_0 (and, in the lost 50,000, hsf_1) per QMNIST's metadata,
  which are field-worker partitions.
- Confidence: high for the quotes; medium for "stationed throughout the US", given the conflict.

**F4.3 Who wrote the test set: high-school students in Bethesda, Maryland.**
- NISTIR 4912, §2.3: "The forms for TD1 were filled out by math and science students in a high school as a
  short exercise during class."
- SD-19 guides, both editions: Bethesda high school students. The school is not named.
- Count: NISTIR 4912, §3.4.1: "The 500 writers of TD1 were similarly partitioned. The number of TD1 digits
  totalled 58646." (MNIST's page and the 1998 paper say 58,527.)
- Confidence: high.

**F4.4 The 1992 First Census OCR Systems Conference.** Wilkinson, R. A., Geist, J., Janet, S., Grother,
P. J., Burges, C. J. C., Creecy, R., Hammond, B., Hull, J. J., Larsen, N. J., Vogl, T. P., & Wilson, C. L.
(1992, August). *The First Census Optical Character Recognition System Conference* (NISTIR 4912). NIST.
DOI [10.6028/NIST.IR.4912](https://doi.org/10.6028/NIST.IR.4912).
- Sponsors and setting: "The U.S. Bureau of the Census (Census) and the National Institute of Standards and
  Technology (NIST) sponsored this Conference". "In late May 1992, all parties that submitted results
  convened in Gaithersburg, Maryland".
- Who took part: "Twenty nine organizations agreed to participate in the Conference." Three did not
  return results; "The remaining twenty six participants, representing over 45 different systems,
  returned over 115 submissions for scoring." AT&T Bell Laboratories, Holmdel, was one (systems ATT_1 to
  ATT_4).
- Training and test: "NIST Special Database 3 (SD3)[1] was sent to the participants to familiarize them
  with the test data formats and for possible use as training data. … NIST Test Data 1 (TD1)[2] was sent
  to each of the participants as the test data." The test "consisted of classifying about 85000 binary
  images of segmented characters"; the training CD held "over 300000 binary images".
- Headline result: "About half of the systems correctly recognized over 95% of the digits, over 90% of the
  upper case letters, and over 80% of the lower case letters in the test. For comparison, a human
  correctly recognized about 98.5% of the test digits." (§2.4: a person classifying the first 10,000 TD1
  digits had "a zero-rejection-rate error rate of 1.57%".)
- Confidence: high.

**F4.5 Did systems do worse on the test writers? Yes.**
- NISTIR 4912, §2.3: "Most participants pointed out that the characters in NIST TD1 seemed different from
  and harder to recognize than those in NIST SD3." "The results suggest that TD1 is significantly harder
  than SD3 for digits, but not significantly harder, only different, for upper and lower case letters."
- NIST's cross-validation (§3.4.1, Table 4; one classifier "not particularly well optimized", 450 writers
  for training, 50 for testing; zero-rejection error rates on digits):

  | Trained on | Tested on SD3 | Tested on TD1 |
  |---|---|---|
  | SD3 (Census) | 1.7% ± 0.3 | 6.8% ± 0.4 |
  | TD1 (high school) | 3.5% ± 0.3 | 3.8% ± 0.5 |

  Quote: "training solely on SD3 implies a 5% loss when classifying TD1." The report treats the absolute
  rates as irrelevant and reads only the comparisons.
- "All participants who used NIST SD3 for training thought that their error rate for TD1 would have been
  lower had they used a better training set." Conclusion: "The digits in NIST SD3 do not represent a
  heterogeneous enough sample of hand-printed digits for optimum training of OCR systems."
- AT&T's account, two years later (ICPR 1994, §2.1): "After the competition was completed, many
  competitors were distressed to see that although they achieved error rates of less than 1% on
  validation sets drawn from the training data, their performance on the test data was much worse. NIST
  disclosed that the training set and the test set were representative of different distributions: the
  training set consisted of characters written by paid US census workers, while the test set was
  collected from characters written by uncooperative high school students."
- Confidence: high. "Uncooperative" is the AT&T authors' word, not NIST's; NIST's own wording is in F4.6.

**F4.6 Why: NIST offered two possible reasons, not one proven cause.**
- Motivation: "The 2100 Census workers who actually returned filled out forms to their employer were
  clearly more motivated than the 1300 who did not, and may be more motivated than the 500 high school
  students who were forced to fill out and return the forms in class. The attitudes of the high school
  students are probably more representative of the attitudes of the general population when filling out a
  Census form."
- The cutting-out step: "The individual characters on the forms obtained from the Census workers were
  isolated by a different segmenter than that used with the forms obtained from the high school students.
  The segmentor used for SD3 failed to successfully segment a much larger fraction of the characters
  presented to it than did the segmenter used to create TD1. If segmenters fail on the most difficult
  characters, then this could be another reason why TD1 appeared more difficult."
- Source: NISTIR 4912, §2.3, pp. 10–11. Confidence: high.
- Safe framing for the drawer: the training digits came from one kind of writer and the test digits from
  another, and systems that looked nearly perfect on the first stumbled on the second. NIST thought the
  students' writing was closer to how the public fills in a census form. Avoid "teenagers write worse".

**Section 4, commonly misstated:** "The test digits were harder because students write badly" (NIST gave
two possible reasons, motivation and a different segmenter, and thought the students were closer to the
general public). "2,000 Census employees" (NIST says 2,100 of 3,400 permanent field workers; QMNIST
rounds to 2000). "SD-1 is the high-school test set" (SD-1 is the 1990 Census forms database; the
high-school set is SD-7 / Test Data 1). "The Census writers worked in Suitland, Maryland" (true for later
partitions; for SD-3, NIST's 1st-edition guide says field personnel across the US).

---

## 5. QMNIST: the lost MNIST digits

**F5.1 Citation.** Yadav, C., & Bottou, L. (2019). Cold Case: The Lost MNIST Digits. *Advances in Neural
Information Processing Systems 32* (NeurIPS 2019), Vancouver. arXiv
[1905.10498](https://arxiv.org/abs/1905.10498) (v2, 4 Nov 2019, comment "Final NeurIPS version"; the PDF
footer reads "33rd Conference on Neural Information Processing Systems (NeurIPS 2019), Vancouver,
Canada."). Code and data: https://github.com/facebookresearch/qmnist (affiliations: New York University;
Facebook AI Research and NYU).
- Confidence: high (read the v2 PDF).

**F5.2 What it found about MNIST's origin.**
- Abstract (v2 PDF): "Although the popular MNIST dataset [LeCun et al., 1994] is derived from the NIST
  database [Grother and Hanaoka, 1995], the precise processing steps for this derivation have been lost to
  time. We propose a reconstruction that is accurate enough to serve as a replacement for the MNIST
  dataset, with insignificant changes in accuracy. We trace each MNIST digit to its NIST source and its
  rich metadata such as writer identifier, partition identifier, etc. We also reconstruct the complete
  MNIST test set with 60,000 samples instead of the usual 10,000. Since the balance 50,000 were never
  distributed, they can be used to investigate the impact of twenty-five years of MNIST experiments on the
  reported testing performances."
- Introduction: "The test set was then downsampled to only 10,000 samples, possibly because manipulating
  such a dataset with the computers of the times could be annoyingly slow. The remaining 50,000 test
  samples have since been lost."
- On the names and counts: "Curiously, this description incorrectly reports that the number of digits in
  the hsf4 partition, that is, the original NIST testing set, as 58,527 instead of 58,646." Footnote 3:
  "These more recent texts incorrectly use the names SD1 and SD3 to denote the original NIST test and
  training sets."
- Confidence: high.

**F5.3 Their "MNIST trivia" (§2.3), the ones useful here.**
- Training-set order: "Even-numbered images among the 58,100 first MNIST training set samples exactly match
  the digits written by writers #2100-#2349, all high school students, in random order. The remaining
  images are the NIST images #0 to #30949 in that order. … Therefore, half of the images found in a typical
  minibatch of consecutive MNIST training images are likely to have been written by the same writer. We
  can only recommend shuffling the training set before assembling the minibatches."
- Centering: "There is a rounding error in the final centering of the 28x28 MNIST images. The average
  center of mass of a MNIST digits is in fact located half a pixel away from the geometrical center of the
  image."
- Duplicates: "There are exactly three duplicate digits in the entire NIST handwritten character
  collection. Only one of them falls in the segments used to generate MNIST but was removed by the MNIST
  authors."
- Confidence: high.

**F5.4 Writer counts, computed by the fact desk from QMNIST's published metadata.** Method: count distinct
values of the "NIST HSF series" and "NIST writer ID" columns in `qmnist-train-labels.tsv.gz` and
`qmnist-test-labels.tsv.gz` (GitHub repo above; series 4 is the high-school partition, 0 and 1 are Census).

| MNIST file | Images | High-school | Census | Writers |
|---|---|---|---|---|
| Training (60,000) | 60,000 | 29,050 images, 250 writers (IDs 2100–2349) | 30,950 images, 289 writers (IDs 0–288) | 539 |
| Test (10,000) | 10,000 | 5,001 images, 249 writers (IDs 2351–2599) | 4,999 images, 48 writers (IDs 326–373) | 297 |

- No writer appears in both files; 836 writers in all.
- Image-match check: I matched QMNIST's images to the MNIST files item by item, in order (MNIST files from
  the ossci-datasets mirror; their .gz sizes, 9,912,422 and 1,648,877 bytes, equal the sizes printed on the
  MNIST page). Median nearest distance allowing a one-pixel shift: 8.7 (training) and 9.0 (test) on a
  0–255 pixel scale, where 255 means one pixel fully different; a deliberately mismatched pairing gives
  2,568. No training pair exceeds 255. QMNIST's Table 1 reports the same 8.7 median for training.
- Confidence: medium-high as facts about MNIST (they rest on QMNIST's reconstruction, which matches
  closely); high as facts about QMNIST's metadata.

**F5.5 Did twenty-five years of reusing one test set mislead people? Less than feared.**
- Table 3 (LeNet-5 variant): trained on MNIST, error 0.82% on the MNIST test set and 1.08% on the 50,000
  lost digits.
- Conclusion: "All these results essentially show that the "testing set rot" problem exists but is far less
  severe than feared." "In practice, this suggests that a shifting data distribution is far more dangerous
  than overusing an adequately distributed testing set."
- Confidence: high.

**Section 5, commonly misstated:** "MNIST's test set always had 10,000 digits" (it was built as 60,000;
50,000 were never distributed and were reconstructed in 2019). "MNIST's preprocessing is fully documented"
(QMNIST: the steps were "lost to time"). "MNIST is perfectly centered" (half a pixel off on average).

---

## 6. The toy's own digits: UCI "Optical Recognition of Handwritten Digits"

**F6.1 The UCI record.** https://archive.ics.uci.edu/dataset/80/optical+recognition+of+handwritten+digits
- Title "Optical Recognition of Handwritten Digits"; "Donated on 6/30/1998"; creators E. Alpaydin and C.
  Kaynak (no affiliations on the page); 5,620 instances.
- DOI [10.24432/C50P49](https://doi.org/10.24432/C50P49), which resolves to https://archive.ics.uci.edu/dataset/80
  (DataCite: publisher "UCI Machine Learning Repository", 1998).
- License: "This dataset is licensed under a Creative Commons Attribution 4.0 International (CC BY 4.0)
  license."
- Recommended citation begins "Alpaydin, E. & Kaynak, C. (1998). Optical Recognition of Handwritten Digits
  [Dataset]." with the UCI Machine Learning Repository as publisher and the DOI link.
- "Introductory Paper": C. Kaynak (1995), "Methods of Combining Multiple Classifiers and Their
  Applications to Handwritten Digit Recognition," MSc thesis, Boğaziçi University.
- Confidence: high.

**F6.2 What the files' own documentation adds (re-read in the UCI zip today).**
- `optdigits.names`, Source: "E. Alpaydin, C. Kaynak / Department of Computer Engineering / Bogazici
  University, 80815 Istanbul Turkey … July 1998".
- "We used preprocessing programs made available by NIST to extract normalized bitmaps of handwritten
  digits from a preprinted form. From a total of 43 people, 30 contributed to the training set and
  different 13 to the test set."
- `optdigits-orig.names` gives the original four-way split: "Training 1934", "Validation 946",
  "Writer-dependent 943", "Writer-independent 1797", and "In optdigits, Training, Validation and
  Writer-dependent sets are combined to form one large training set and the Writer-independent set is the
  test set."
- Header of the original files: "BU handwritten digit database: E Alpaydin C Kaynak 1995", with "density =
  300".
- So scikit-learn's 1,797 digits are the writer-independent test set: 13 writers by the UCI documentation
  (14 by the paper, F6.4).
- Confidence: high.

**F6.3 The paper.** Alpaydin, E., & Kaynak, C. (1998). Cascading classifiers. *Kybernetika*, 34(4),
369–374. ISSN 0023-5954. Stable URL (DML-CZ): http://hdl.handle.net/10338.dmlcz/135217 ; PDF:
https://dml.cz/bitstream/handle/10338.dmlcz/135217/Kybernetika_34-1998-4_3.pdf . zbMATH Zbl 1274.68284.
No DOI found; cite the handle.
- Affiliation: "Ethem Alpaydın, PhD, Associate Professor and Cenk Kaynak, MSc., Department of Computer
  Engineering, Boğaziçi University, Istanbul TR-80815. Turkey."
- Footnote: "Supported by Tübitak Grant EEEAG-143. The form processing routines are by NIST."
- Confidence: high.

**F6.4 Forty-three writers or forty-four? The two primary sources disagree.**
- Kybernetika, §3: "44 people filled in forms which are randomly divided into two clusters of 30 and 14
  forms. From the first 30, three sets are generated: A training set of 1,934 examples, a validation set of
  946 examples and a writer-dependent set of 943 examples. The other 14 forms containing 1,797 examples from
  distinct writers make up the writer-independent (WI) test set." (Checked against the page image.)
- The set sizes match the UCI files exactly (1,934 / 946 / 943 / 1,797), so this is the same dataset. The
  UCI documentation says 43 people and 13 test writers.
- Safe copy: "about forty people" or "43 people, according to the dataset's documentation".
- Confidence: high that the sources disagree; which is right is unresolved.

**F6.5 Who the writers were, and where and when they filled in the forms: not stated.** Neither the UCI
page, `optdigits.names`, `optdigits-orig.names`, nor the Kybernetika paper says who the writers were or
where or when the forms were filled in. What is stated: the dataset was made by Alpaydın and Kaynak at
Boğaziçi University, Istanbul; the original files are dated 1995; it was donated to UCI in 1998. Kaynak's
1995 thesis is not online (Boğaziçi's department lists it, advisor Alpaydın; I saw that record only as a
search snippet, https://legacy.cmpe.bogazici.edu.tr/node/6890).
- Confidence: high for "not stated". Do not write that the writers were students or staff.

**F6.6 The NIST preprocessing (NISTIR 5469).** Garris, M. D., Blue, J. L., Candela, G. T., Dimmick, D. L.,
Geist, J., Grother, P. J., Janet, S. A., & Wilson, C. L. (1994, July). *NIST Form-Based Handprint
Recognition System* (NISTIR 5469). DOI [10.6028/NIST.IR.5469](https://doi.org/10.6028/NIST.IR.5469).
- Quote (p. 35): "The normalization method bounds the character data within a segmented image with a box,
  and that box is scaled to fit exactly within a 20 by 32 pixel region, and the aspect ratio of the
  original character is not preserved. The resulting 20 by 32 pixel character is then centered within a 32
  by 32 pixel image. … The technique also applies a simple morphological operator in an attempt to
  normalize the stroke width within the character image. If the pixel content of a character image is
  significantly high, then the image is eroded (strokes are thinned). If the pixel content of a character
  image is significantly low, then the image is dilated (strokes are widened)." (Scan text reads
  "exactiy"; corrected.)
- Whether Alpaydın and Kaynak also used NIST's later shear (slant) step before counting blocks: not
  stated.
- Confidence: high for the quote.

**F6.7 The toy's digits beside MNIST.**

| | UCI / scikit-learn digits | MNIST |
|---|---|---|
| Writers | 43 (UCI docs) or 44 (paper), not described | 836 in the distributed files: Census Bureau field workers and Bethesda high-school students |
| Made | Boğaziçi University, Istanbul, files dated 1995 | AT&T Bell Labs, New Jersey, 1994 |
| Starting image | binary, NIST-normalized: box stretched to 20×32 (shape not kept), centered in 32×32, stroke width evened | NIST binary scaled into 20×20 keeping its shape, grey edges from anti-aliasing, centered by center of mass in 28×28 |
| What the network sees | 8×8 grid of counts, each 0–16 (inked pixels in a 4×4 block) | 28×28 grey levels 0–255 |
| Size | 3,823 training + 1,797 test (scikit-learn ships the 1,797) | 60,000 training + 10,000 test |
| License | CC BY 4.0 (UCI) | none stated on the original page |

- Confidence: high (every cell is sourced above).

**Section 6, commonly misstated:** "scikit-learn's digits are a small version of MNIST" (different writers,
different place and year, different preprocessing). "The 8×8 digits are tiny photos" (each number counts
inked pixels in a 4×4 block of a 32×32 bitmap). "scikit-learn's 1,797 digits come from 43 people" (they
are the test file, from 13 writers per UCI or 14 per the paper). "The UCI writers were students" (not
stated anywhere I found).

---

## 7. The ten scores are not calibrated probabilities

**F7.1 Guo et al. (2017).** Guo, C., Pleiss, G., Sun, Y., & Weinberger, K. Q. (2017). On calibration of
modern neural networks. *Proceedings of the 34th International Conference on Machine Learning*, PMLR 70,
1321–1330. https://proceedings.mlr.press/v70/guo17a.html
- What "calibrated" means (§1): "the probability associated with the predicted class label should reflect
  its ground truth correctness likelihood."
- Abstract: "We discover that modern neural networks, unlike those from a decade ago, are poorly
  calibrated."
- §1: "we demonstrate on several computer vision and NLP tasks that neural networks produce confidences
  that cannot represent true probabilities."
- Overconfidence (§5): "we see that the uncalibrated ResNet tends to be overconfident in its predictions."
- Nuance that matters for a tiny network: in their Figure 1 comparison on CIFAR-100, "We see that LeNet is
  well-calibrated, as confidence closely approximates the expected accuracy … On the other hand, the
  ResNet's accuracy is better, but does not match its confidence." The overconfidence finding is about
  large modern networks.
- Confidence: high.
- Safe framing: a network's top score is not a promise about how often it is right. Do not cite Guo for
  "small networks are overconfident".

**F7.2 Hendrycks & Gimpel (2017): high scores on things that are not digits.** Hendrycks, D., & Gimpel, K.
(2017). A baseline for detecting misclassified and out-of-distribution examples in neural networks.
*ICLR 2017*. arXiv [1610.02136](https://arxiv.org/abs/1610.02136) (read v3; header "Published as a
conference paper at ICLR 2017").
- §1: "these classifiers often fail silently by providing high-confidence predictions while being woefully
  incorrect".
- §1: "Indeed, random Gaussian noise fed into an MNIST image classifier gives a "prediction confidence" or
  predicted class probability of 91%, as we show later. Throughout our experiments we establish that the
  prediction probability from a softmax distribution has a poor direct correspondence to confidence."
- Their MNIST classifier "is a three-layer, 256 neuron-wide, fully-connected network". Table 2, mean top
  softmax score on inputs that are not MNIST digits: Omniglot handwritten characters 86%, notMNIST typeface
  letters 92%, black-and-white CIFAR-10 photos 87%, Gaussian noise 91%, uniform noise 83%.
- The balancing finding (abstract): "Correctly classified examples tend to have greater maximum softmax
  probabilities than erroneously classified and out-of-distribution examples, allowing for their
  detection." A low top score is a useful warning; a high one is not proof.
- Confidence: high.

**Section 7, commonly misstated:** "The softmax score is the chance the answer is right" (not unless
calibrated, and calibration is not automatic). "The scores add up to 100%, so they are probabilities"
(summing to one does not make them calibrated). "If you draw a letter, the network will say it doesn't
know" (a ten-way softmax has no "none of these" answer and must share 100% among the ten digits; on
letters and noise, H&G's MNIST network averaged 83–92% on its top guess).

---

## 8. Check reading (optional story)

**F8.1 The 1997 paper.** Le Cun, Y., Bottou, L., & Bengio, Y. (1997). Reading checks with multilayer graph
transformer networks. *Proc. ICASSP-97*, vol. 1, pp. 151–154, Munich. DOI
[10.1109/ICASSP.1997.599580](https://doi.org/10.1109/ICASSP.1997.599580). Open copy:
http://leon.bottou.org/publications/pdf/icassp-1997.pdf
- Abstract (read from the page image): "It is deployed commercially and reads million of business and
  personal checks per month with record accuracy." [sic, "million"]
- Confidence: high.

**F8.2 The 1998 paper's account.** (Citation in F3.5.)
- Abstract: "reads several million checks per day" (F3.6).
- Introduction: "This system is in commercial use in the NCR Corporation line of check recognition systems
  for the banking industry. It is reading millions of checks per month in several banks across the United
  States." (Per day in the abstract, per month in the introduction: the paper disagrees with itself.)
- §X.D: "An independent test performed by systems integrators in 1995 showed the superiority of this system
  over other commercial Courtesy amount reading systems. The system was integrated in NCR's line of check
  reading systems. It has been fielded in several banks across the US since June 1996, and has been
  reading millions of checks per day since then."
- What it read: "For simplicity (and speed requirements), our initial task is to read the Courtesy amount
  only." The courtesy amount is "written with numerals".
- Saying "I don't know" was built in: "The threshold of economic viability for automatic check readers, as
  set by the bank, is when 50% of the checks are read with less than 1% error. The other 50% of the check
  being rejected and sent to human operators." §X.C is titled "Rejecting Low Confidence Checks". Result: "On
  646 business checks that were automatically categorized as machine printed the performance was 82%
  correctly recognized checks, 1% errors, and 17% rejects."
- What it was trained on: "The neural network classifier was initially trained on 500,000 images of
  character images from various origins spanning the entire printable ASCII set." Then on characters cut
  from real checks.
- Confidence: high.
- Safe copy: "By 1996 a convolutional network from AT&T was reading the amounts on millions of checks in US
  banks, inside NCR's check machines."

**F8.3 NCR built the machines.** LeCun's research page (http://yann.lecun.com/ex/research/index.html):
"Several products have been brought to the market, including a faxed form reader, a check reading machine
(built by NCR), and an automatic teller machine that can read checks and bills deposited by bank customers
(also built by NCR)." Also: "At the end of 1995, AT&T decided to spin off Lucent and NCR."
- Confidence: medium (the author's own page; consistent with the 1998 paper).

**F8.4 "10–20% of all US checks" appears only on LeCun's own pages.**
- Home page (http://yann.lecun.com/): "A system I helped develop reads an estimated 10 percent of all the
  checks written in the US."
- Bio (http://yann.lecun.com/ex/bio.html): "The character recognition technology he developed at Bell Labs
  is used by several banks around the world to read checks and was reading between 10 and 20% of all the
  checks in the US in the early 2000s."
- I found no paper, NCR document or Federal Reserve figure behind either number.
- Confidence: high that the pages say it; **low/unverified** as a fact. If used, attribute it ("LeCun has
  estimated…"). Prefer "millions of checks" from the 1998 paper.

**Section 8, commonly misstated:** "It read whole checks" (the numeric amount). "It was trained on MNIST"
(the paper says 500,000 characters "from various origins", then characters from checks; it does not name
MNIST). "It read 10–20% of US checks," stated as documented fact (the creator's own estimate). "It read
everything" (rejecting about half the checks and sending them to people was the design target).

---

## Commonly misstated, in one place (the copy avoids these)

1. scikit-learn's digits are a small MNIST. (Different writers, place, year and preprocessing; F6.7.)
2. MNIST was written by high-school students. (About half; the rest by Census Bureau field workers.)
3. MNIST was written by about 250 people. (539 in training, 297 in the test file, 836 in all; F5.4.)
4. The first 5,000 MNIST test digits are the clean Census ones. (Reversed; F2.7.)
5. SD-1 is the high-school set. (NIST calls it Special Database 7 / Test Data 1.)
6. MNIST = "Mixed NIST". (It is "Modified NIST".)
7. MNIST was made in 1998, or at NYU, Google or Microsoft. (1994, AT&T Bell Labs.)
8. MNIST digits are 28×28. (They fit a 20×20 box inside a 28×28 frame.)
9. MNIST's test set was always 10,000 digits. (Built as 60,000; 50,000 never released until QMNIST.)
10. The high-school digits were harder because students write badly. (NIST gave two possible reasons.)
11. The UCI digits came from 43 people, stated as settled. (The authors' paper says 44.)
12. The UCI writers were students or staff. (Not stated.)
13. Softmax scores are probabilities of being right. (Not calibrated by default; high on noise and letters.)
14. LeNet read 10–20% of all US checks, stated as documented fact. (Only the creator's own estimate.)
15. MNIST has a known open license. (None on the original page.)
16. Aggarwal section numbers from the 1st edition. (2nd ed.: MNIST is 1.7.1, p. 21.)

## Could not verify (do not publish without a further check)

- Who the UCI writers were, and where and when they filled in the forms; Kaynak's 1995 thesis is not
  online.
- Whether the UCI set has 43 writers (UCI docs) or 44 (Kybernetika).
- Whether the UCI bitmaps went through NIST's shear (slant) step.
- The name of the Bethesda high school.
- Whether SD-3's Census writers were spread across the US (NIST 1st-ed guide, NISTIR 4912) or in
  Suitland, Maryland (NIST 2nd-ed guide).
- The "10–20% of US checks" figure (LeCun's own pages only).
- MNIST's exact public release date (QMNIST says 1998; the earliest archive capture is Feb 1999).
- The IEEE Xplore conference dates for ICPR 1994 (search snippet only; Bottou's page says October 1994).
- QMNIST's NeurIPS proceedings page and page numbers (cited from arXiv v2).
- What Aggarwal's 1.7.1 says about MNIST (contents only).
- Any license for MNIST.

## 9. Locally verified by the toy's builder

*Checked by running code on 23 Dec 2026 (Flame). `tools/train-digits.py` repeats every check below and
stops with a WIRING FAILURE if any of them stops holding.*

**F9.1 scikit-learn's `load_digits` is UCI's test file, byte for byte.** The UCI archive
(https://archive.ics.uci.edu/static/public/80/optical+recognition+of+handwritten+digits.zip, SHA-256
0d7b054f…0a23fb0 as fetched) holds `optdigits.tes`, 1,797 rows. `load_digits().data` (scikit-learn 1.8.0)
equals those 1,797 rows exactly, labels included. scikit-learn's own description says so too: "This is
a copy of the test set of the UCI ML hand-written digits datasets". Confidence: high.

**F9.2 The 8×8 numbers really are counts of the 32×32 bitmaps.** Summing each 4×4 block of the original
bitmaps in `optdigits-orig.windep` (1,797 bitmaps, 32×32, "density = 300") reproduces `optdigits.tes`
exactly, in order. Likewise `optdigits-orig.tra` + `.cv` + `.wdep`, joined in that order, count down to
`optdigits.tra` (3,823 rows). The toy's eye (`blockSum(…, 4)`) is checked against these counts in
`tests/digits.test.js`. Confidence: high.

**F9.3 What the bitmaps look like after NIST's sizing (all 5,620).** Height is the full 32 rows in 96%
of them; width clusters at 20 (the mode; 19 to 22 cover most), as NISTIR 5469's "20 by 32" predicts,
with the spread presumably from the stroke step. The share of the 32×32 grid that is ink: 1st
percentile 25.0%, median 30.7%, 99th percentile 39.2%. The toy's stroke step aims for 25% to 39%, "the
range nearly all the forms fall in". Leftmost pixels of the top and bottom rows line up within one
pixel in only 44% of bitmaps, which suggests (not proves) that NIST's shear step was not applied;
the page says only that the sources don't say. Confidence: high for the measurements.

**F9.4 The reader's numbers** (written to `site/src/toys/digits/reader-facts.json`, computed from the
rounded weights the browser runs): trained on 3,823 digits (30 writers per UCI); held-out test on 1,797
(13 other writers per UCI, 14 per the paper): 1,739 right, 96.8%. Same recipe trained on the 2,880
`tra`+`cv` digits: 930 of 943 writer-dependent digits right (98.6%) against 1,731 of 1,797 strangers'
(96.3%). Softmax regression with no hidden layer: 1,703 of 1,797 (94.8%). When the top share was 0.9 or
more (1,573 digits), 1,565 were right (99.5%). One hidden neuron (index 7) can never activate: bias
−0.149, largest |weight| 0.00012, best possible pre-activation −0.1489 < 0. Confidence: high (computed;
`tests/digits.test.js` rechecks the JS side). Disclosure: the first training run had a bug in the rule
that picks the L2 penalty (the "within 0.3 points" comparison drifted), chose 0.3 and scored 95.8% on
the strangers; the fixed rule picks 0.1 from validation scores alone. The test set was therefore seen
twice in development. The page says the settings were chosen from the training writers' digits, and
doesn't say "tested once".

**F9.5 "Actual quality measure."** `optdigits.names`, section 5: "The test set was used for
writer-independent testing and is the actual quality measure." Confidence: high (read in the UCI zip).
