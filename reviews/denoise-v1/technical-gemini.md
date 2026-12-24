# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to corrupt handwritten digits and draw non-digits, compare a denoising autoencoder with a copying twin, and complete three challenges—rescuing a misread digit, tipping a digit into another class, and pulling a doodle toward a digit—to discover that learning to repair damage teaches general data structure rather than pixel-exact restoration. A newcomer sees the opening *action* (`"Your goal: smudge a handwritten digit, and see if the cleaner can clean it up."`) right away, but not the full three-part goal: `"Find: rescue · fool it · doodle · 0 of 3"` sits unexplained below the fold until Step 7, and the first-screen preview already reads `"3"` before cleaning, obscuring why cleaning matters.

1. **[P1 must fix] Undefined “digit reader” and unstated lesson that the cleaner never saw `0–9` labels**
- **Quoted text:** `"The digit reader reads the smudged one as 3 and the cleaned one as 3."` / `"It was shown thousands of smudged digits and asked, every time, for the clean digit back"`
- **Why it’s a problem:** `"The digit reader"` is never introduced on the page (only `agents.md` mentions Toy 1.9). Learners aren’t told it is a separate, fallible classifier (wrong on 3.2% of clean digits, and forced to pick `0–9` even on a blank pad or heart). Worse, constant `0–9` readouts imply the cleaner uses digit labels—missing §5.10.2’s core lesson that it learns from unlabeled pictures. Also, the hero preview’s smudged `3` already reads as `3`, making cleaning look pointless.
- **Suggested rewrite:** Show a *rescued* `3` in the hero card (smudged read as `8`, cleaned as `3`), and add: `"Nobody told the cleaner which digit is a 3 or a 5—it never saw labels, only pictures. A separate classifier, the digit reader, guesses 0–9 afterward to test readability."`

2. **[P1 must fix] Blank-pad ghost digit, contradictory `Fig. 3`, unverified Challenge 3, and “half a square”**
- **Quoted text:** `"Fig. 3. Draw something first."` / `"It added ink to 44 squares and took ink away from 0 (counting changes of more than half a square)."` / `"On an empty pad, draw something that isn't a digit, so the cleaned picture is at least 10 squares closer to a real digit than your drawing."`
- **Why it’s a problem:** On Step 6’s blank pad (`sigmoid-step.png`), `"Cleaned"` already shows a 44-square purple ghost (bias activations on all-zero input), while `Fig. 3` displays a purple `4` beside `"Draw something first."` Challenge 3 claims to verify `"something that isn't a digit"`, which it cannot—a messy `0` or single dot passes, contradicting `"It can't say 'that's not a digit'"`. Finally, `"half a square"` confuses pixel *area* with greyscale *darkness* (`> 0.5`).
- **Suggested rewrite:** Hide `Fig. 3`’s image while the pad is blank; explain the ghost (*"every lesson had ink, so blank paper looks erased"*); replace `"more than half a square"` with `"more than 0.5 in darkness"`; and rewrite Challenge 3: `"On an empty pad, draw a non-digit doodle (your call—the app can't tell!) that cleaning moves at least 10 squares closer to a real digit."`

3. **[P1 must fix] Contradictory hints in `agents.md` (`"the challenge's 3"` vs. `"this 2"`)**
- **Quoted text:** `"Hints if stuck: on the challenge's 3, a line down its left side makes the reader see an 8 (try the cleaner); a line down the right side of a stranger's 5 gets cleaned into a 9."` / `"Stuck? Rub out the bottom stroke of this 2 with the eraser."`
- **Why it’s a problem:** Step 1 loads `3`, Step 6 clears the pad, and Step 7 (the challenge) loads `"this 2"`. An AI helper will tell stuck learners to edit `"the challenge's 3"` when none is loaded—and button `5` toggles between *two* writers’ digits.
- **Suggested rewrite:** `"Hints if stuck: on Step 7's 2, erase its bottom stroke (or press 3 once and draw a line down its left side); for challenge 2, press 5 once and draw a line down its right side."`

4. **[P1 must fix] Step 6 and `Fig. 3` imply memorized training digits and nearest-neighbor projection**
- **Quoted text:** `"It pulls whatever you draw toward the nearest thing it knows how to draw."` / `"Below, see how far your drawing is from the closest real digit it learned from, and how far the cleaned one is."`
- **Why it’s a problem:** Pairing `"nearest thing it knows"` with a displayed training digit (`Fig. 3`) implies the network stores training examples and retrieves the closest match. Far from the manifold, a DAE need not move toward the *nearest* digit (Alain & Bengio, 2014)—and `Fig. 3` checks 1,000 digits, not all 3,823.
- **Suggested rewrite:** `"It nudges drawings toward digit-like shapes (not always the closest one). The cleaner stores no example digits, only weights; below, as an outside ruler, we compare against 1,000 training digits."`

5. **[P2 should fix] Step 3’s tile framing builds binary-ReLU, positive-only, and matrix-inverse misconceptions**
- **Quoted text:** `"rebuilt from those 64, through the very same links read the other way."` / `"the ones lit up are what the cleaner is using to rebuild your picture."`
- **Why it’s a problem:** ReLU is graded, not binary on/off (`agents.md`: `"on (its total above zero)"`); omitting *negative* (ink-blocking) links and biases `b₂` leaves stroke removal unexplained; and calling `Wᵀ` `"read the other way"` without noting tied weights are optional risks confusing transpose with inversion.
- **Suggested rewrite:** `"rebuilt from those 64—here reusing the same link grid flipped (an optional shortcut, not an inverse). Brighter glow means stronger firing; each tile has ink-adding and ink-blocking links, letting it erase stray strokes."`

6. **[P2 should fix] Challenge 2 (“Fool the cleaner”) is ambiguous and misframes boundary-crossing**
- **Quoted text:** `"Smudge a stranger's digit so the cleaned picture is read as a different digit."`
- **Why it’s a problem:** `"different"` leaves unclear whether vs. the stranger’s original digit or vs. your smudged picture. Turning a `5` into an obvious `9` isn’t *fooling* the cleaner—it faithfully cleaned a `9`, muddying adversarial examples later.
- **Suggested rewrite:** `"Tip a digit into a neighbor: Smudge a stranger's digit (without clearing it) so the cleaned picture reads differently from the stranger's original—ideally while yours still reads right."`

7. **[P2 should fix] Tour hides controls referenced below (`twin`, `Fig. 1`), misorders figures, and buries `Clean again`**
- **Quoted text:** `"Switch to the twin that never saw a smudge and press Specks."` / `"Clean again puts the cleaned picture back on the pad to clean once more."`
- **Why it’s a problem:** At Step 6, the twin toggle and `Fig. 1` tiles are hidden while `More to try` below tells learners to use the twin, leaving `Fig. 3` above `Fig. 2` with no `Fig. 1`. `Clean again` acts on *your pad* yet sits inside `STRANGERS' DIGITS` fine print, and `phone.png` pushes the live pad past two screens of intro.
- **Suggested rewrite:** Put `Clean again` in the pad toolbar; auto-reveal all panels when interacting with `Try this`/`More to try` (dropping fixed `Fig.` numbers); explain `Find: rescue · fool it · doodle` on tap; and compact the mobile header.

8. **[P2 should fix] Historical contradiction (`"specks and other noises came later"`) and unglossed `νd`**
- **Quoted text:** `"They used one kind of damage: “a fixed number νd of components are chosen at random, and their value is forced to 0”; specks and other noises came later."`
- **Why it’s a problem:** Rummage’s 1987 box notes LeCun and Gallinari et al. flipped `"a fraction of their bits"` at random—binary salt-and-pepper ("specks") 21 years *before* 2008. Also, `νd` is undefined.
- **Suggested rewrite:** `"In 2008 they zeroed out a random fraction of inputs (“forced to 0”), adding salt-and-pepper specks and Gaussian noise in their 2010 experiments."`

9. **[P3 nice to have] Imprecise test-set note, unglossed math terms in Science, and opaque cross-toy references**
- **Quoted text:** `"our first version (different hidden units, separate rebuilding links) also printed these test numbers before we settled the recipe on the training writers' slice"` / `"STRANGERS' DIGITS · by 13 people the cleaner never saw (held-out)"` / `"like Toy 3.3's but with a bend in it"` / `"That's Toy 7.1's job, learned a different way."`
- **Why it’s a problem:** A different architecture printed *its own* scores on that test set, not `"these test numbers"`. `"The science below"` uses `ReLU`, `σ`, `Wᵀ`, `biases`, `cross-entropy`, and `Adam` before `cleaner.js` defines `ReLU`/`sigmoid` (leaving `bias`, `cross-entropy`, `Adam` undefined), while `(held-out)`, `"with a bend in it"`, and forward-referencing `Toy 7.1` assume outside context.
- **Suggested rewrite:** Say `"an earlier prototype was checked once on these 1,797 digits before we picked settings on a validation slice of the 30 training writers"`; drop `(held-out)` from the bench header; gloss `ReLU`, `σ`, `Wᵀ`, `bias`, `cross-entropy`, and `Adam` on first mention; and spell out `"with nonlinear cutoffs"` and `"restoring memories from fragments, like Hopfield networks (Toy 7.1)"`.
