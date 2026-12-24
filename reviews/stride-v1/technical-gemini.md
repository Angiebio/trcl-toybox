# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to predict the output feature map's width before a square window slides across a square picture, discovering by counting starting spots how picture width, window size, padding, and stride determine output size. A newcomer sees the bold `"Your goal"` sentence immediately on desktop and phone, but cannot parse it yet: `"the map"`, `"window"`, `"padding"`, and `"step"` appear before any is defined or shown, mobile pushes the bench below the fold (`phone.png`), Toy 9.1 is unpublished, and the hero diagram contradicts its caption.

1. **P1 (must fix)**
- **Quote:** `"A picture 10 wide, a ring of pretend paper, a 3-wide window taking steps of 2. How wide is its map? By the end you'll know before it slides."`
- **Problem:** In `first-screen.png` and `phone.png`, the SVG draws an 8×8 white grid inside a 1-square lilac border (10×10 total), not a 10-wide picture plus padding (12×12). Calling that 10-wide *padded* grid `"A picture 10 wide, a ring of pretend paper"` teaches beginners to count padding inside $n$, yielding **4** from the drawing versus **5** from the caption. Its solid-lilac border also mismatches the bench's dotted padding.
- **Rewrite:** Keep the 8×8 inner grid, make its outer ring dotted, and write: `"A picture 8 wide, a ring of pretend paper (10 across in all), a 3-wide window taking steps of 2. How wide is its map? By the end you'll know before it slides."`

2. **P1 (must fix)**
- **Quote:** `"Every filter in Toy 9.1 made a map smaller than its picture."`; Step 1: `"In Toy 9.1 my 16-square portrait made a map only 14 squares wide. Here's the middle of my portrait, 8 squares wide, and a 3-wide window that counts the ink under it. Before it slides: how wide will its map be?"`; Step 2: `"Try filter widths from 1 to 5."`
- **Problem:** The footer marks `9.1 Sliding Filters` as `coming`, stranding newcomers. Neither the intro nor Step 1 defines `"the map"` (one square recorded per window stop)—that waits until `"What just happened"`. `"16-square portrait"` means 16 squares total (4×4), not 16 wide (16×16). Unpadded windows shrink pictures only when $k>1$ (disproved in Step 2 with `Window: 1`), and Step 2 says `"filter widths"` while the control says `Window`.
- **Rewrite:** Intro: `"Slide a 3-wide window across a picture, recording one square in a new grid—the map—at each stop, and the map comes out smaller. Here you'll see how much smaller, and how pretend-paper padding or bigger steps change it."` Step 1: `"Here's the middle of my 16-by-16 portrait, 8 squares wide. My 3-wide window counts ink at each stop to make one map square. Before it slides: how wide will the map be?"` Step 2: `"Try window widths from 1 to 5."`

3. **P1 (must fix)**
- **Quote:** `"Predictions: 1 2 3 4 5"` (`0 of 5`, directly below `Slide` in `sigmoid-step.png`)
- **Problem:** Square buttons `[1]`–`[5]` labeled `Predictions:` sit right under `Slide`, styled identically to `Window [1]`–`[5]`. Told to `"make a guess before each slide"`, a learner predicting width `3` (as in Step 6) clicks `[3]` as their answer—hijacking them into Challenge Round 3—while in Step 1 (answer `6`) choices inexplicably stop at `5`.
- **Rewrite:** Relabel `"Challenge rounds: R1 · R2 · R3 · R4 · R5 (0 of 5 solved)"` or hide until Step 7.

4. **P2 (should fix)**
- **Quote:** `"padding that keeps the size	p = (k − 1) / 2	“same” (or half) padding"`; `"Which padding keeps the map the same width as the picture for a 5-wide window? For a 4-wide one?"`; `"No padding at all is “valid” (the window only goes where it fits): the map is n − k + 1 wide."`
- **Problem:** The summary table omits **odd $k$** and **step $s=1$**. With `STEP: 2 squares` active, $p=1, k=3$ halves an 8-wide picture to 4, and `More to try` #2 has no answer for a 5-wide window either. Unqualified `"keeps the size"` also clashes later with TensorFlow (`"SAME"` gives $\lceil n/s\rceil$ when $s>1$) and PyTorch (`padding='same'` forbids $s>1$). In `"Valid, same and full"`, putting `"at steps of 1"` only on `"same"` implies `"valid"` ($n-k+1$) and `"full"` ($n+k-1$) ignore stride.
- **Rewrite:** Table: `"padding that keeps the size (odd k, step 1) | p = (k − 1) / 2 | “same” (or half) padding"`. Prefix `More to try` #2 and `"Valid, same and full"` with `"At steps of 1, ..."`.

5. **P2 (should fix)**
- **Quote:** `"Half a step doesn't happen, so the window stops early, and my last column is never looked at at all."`; `"A step of 2 gives the same map as a step of 1 with every other spot thrown away, but without wasting the work of computing them."`
- **Problem:** In `sigmoid-step.png`, Step 6 mentions only the `"last column"` (8 squares), while **both** the last column and bottom row are hatched `0` and `"15 squares are never looked at"` appears right below. Likewise, in 2D, stride 2 keeps every second row *and* column—discarding **three-quarters** of stride-1 stops (27 of 36), not half (`"every other spot"`).
- **Rewrite:** Step 6: `"Half a step doesn't happen, so the window stops early across and down—leaving my last column and bottom row (15 squares) never looked at."` Science note: `"A step of 2 gives the same map as a step of 1 keeping only every second row and column (skipping three-quarters of the spots), without computing them."`

6. **P2 (should fix)**
- **Quote:** `"PADDING · rings of pretend paper, always 0 (zero padding, p)"`; Step 4: `"How many rings make every square count the same?"`
- **Problem:** Zero matches background only because paper is coded `0`. In 0–255 photos or microscopy (white = `255`, black = `0`) or CT scans (air = `−1000`), zero-padding still inserts `0`s, creating a false edge; burying this in the optional 1989 note misleads science students. Step 4 also frames 2 rings (`"full"`) as ideal without noting a corner stop then reads 8 fake zeros to 1 real pixel.
- **Rewrite:** Add to Step 3: `"Here blank paper is 0, so zero-padding blends in—though real networks pad with 0 even when background isn't 0!"` Add to Step 4: `"How many rings make every square count the same? (Catch: a corner stop is then 8 parts pretend paper to 1 part picture, so real networks usually stop at 1 ring.)"`

7. **P3 (nice to have)**
- **Quote:** `"Corner square: looked at 1 time. A middle square: 4 times. 15 squares are never looked at."`
- **Problem:** In `sigmoid-step.png`, three corners display `0` (only top-left is `1`), center squares show `1`, `2`, or `4`, and `HOW OFTEN` stays open above the unlabeled (`5`–`12`) `Picture` slider during Step 6.
- **Rewrite:** `"Top-left corner: 1 time (other corners: 0). Interior: up to 4 times. 15 squares are never looked at."` Auto-uncheck `HOW OFTEN` after Step 4, keep `PICTURE AND WINDOW` above it, and label slider ends `5` and `12`.

8. **P3 (nice to have)**
- **Quote:** `"The paper doesn't say how far the background reached, but the size rule can work it out: with two rings, 16 + 2 × 2 − 5 = 15 squares of room, 7 whole steps of 2, plus the first spot, makes 8."`
- **Problem:** LeCun's `"virtual background plane"` had no finite outer edge, and 8 stops at stride 2 span 19 columns across 16—touching only 3 background columns total (leaving one second-ring side untouched).
- **Rewrite:** `"Its virtual background plane returned −1 anywhere past the edge; in our symmetric size rule, p = 2 gives 8 (leaving one outer ring untouched)."`
