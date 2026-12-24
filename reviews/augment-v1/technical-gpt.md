# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The central lesson overstates what augmentation teaches.**  
   “It learns the nudges it's shown, and only those.” “Nudged copies teach the reader to find a 7 anywhere.”

   Networks can generalize to unseen transformations and fail on familiar ones. The grid measures accuracy at 25 positions. It doesn't measure whether individual predictions stay unchanged.

   **Rewrite** “Sideways practice helped much more sideways than up and down. Practicing both helped across this grid. Even then, some digits still fooled it.”

2. **P1 — The label rule conflates ambiguity with changing classes.**  
   “A mirrored 3 or 5 isn't a 3 or a 5 any more.” “Mirror copies did the same to the 3s and 5s.”

   A backwards digit may be recognizable, ambiguous or unlike ordinary handwriting. The reported accuracy drops don't establish that 3s and 5s were mistaken for each other.

   **Rewrite** “An upside-down 6 can look like a 9. Mirrored 3s and 5s can look unlike anything people normally write. Teaching with those copies made ordinary 3s and 5s harder for this reader.”

3. **P1 — The individual prediction percentage is unexplained.**  
   “Plain lessons read it as 4 (share 76%) ✗”

   Beside a grid of measured percentages, this invites learners to interpret 76% as observed accuracy or a reliable probability of being right. Softmax produces a distribution across the ten choices. Its calibration hasn't been established. See [Guo et al.](https://proceedings.mlr.press/v70/guo17a.html).

   **Rewrite** “The reader picked 4. It gave 4 the biggest share of its vote, 76% out of 100% across all ten digits. The answer was 0. A strong vote can still be wrong.”

4. **P2 — The goal needs a clearer finish line.**  
   “Your goal: help a little reader that learned from centered digits read off-center ones”

   The learner should choose training changes that improve off-center reading while preserving centered accuracy and correct labels, and a newcomer sees that general goal early enough on both screens. However, the measurable target comes much later, and two challenges deliberately produce weaknesses.

   **Rewrite** “Your mission is to get 80% right around the outside of the grid and keep 90% right in the middle. Then find two ways to fool your reader.” Put Start immediately underneath, especially on phones.

5. **P2 — The grid needs a worked example before the first prediction.**  
   “Which squares of the Your recipe grid light up?”

   The tiny legend sits below the numbers. Learners must distinguish picture squares, grid squares, percentages and the selected example. Higher scores actually appear darker.

   **Rewrite** “Each box tests the same 500 digits. The middle means no movement. The bottom-right box means two steps right and two down. Darker purple means more right. Which boxes do you predict will get darker?” Add direction labels around the grid.

6. **P2 — The tour asks learners to inspect a change before enabling it.**  
   “Look at this 6's versions. Some of them look an awful lot like a 9” followed by “Turn on ‘Upside down’ and press Teach.”

   The preview depends on the current recipe. The step-six screenshot also shows both grids unchanged while discussing substantial losses.

   **Rewrite** “Choose 6 under One lesson. Turn on Upside down. Before pressing Teach, would you call every copy a 6? Now teach and check the mix-ups.” Clearly distinguish published averages from the learner's current results.

7. **P2 — The padding guarantee fails for combined changes.**  
   “Nudges never lose ink: the digits have 2 squares of paper all round.”

   `vary()` rotates before shifting. A 14° turn can move ink from row 2, column 5 into row 1, column 7 (zero-based). A subsequent two-square upward shift discards it.

   **Rewrite** “Nudging an original digit by up to two squares keeps all its ink. Turning it first can bring ink close enough to the edge to lose some.”

8. **P2 — Matching run numbers doesn't fully control the comparison.**  
   “A run number fixes its luck (its starting numbers and its dice)”

   Lesson selection and augmentation consume the same random stream. Enabling another change alters subsequent lesson selections. A single comparison therefore changes more than the recipe.

   **Rewrite** “Matching runs start with the same network. Different recipes can also change which lessons come up next.” Prefer separate seeded streams for lesson selection and transformations, then regenerate the survey.

9. **P2 — The takeaway contradicts the explanation of prior knowledge.**  
   “Changed copies aren't new information.”

   Choosing a transformation supplies useful information about the task. What the copies lack is independent observations.

   **Rewrite** “We didn't collect anyone else's handwriting. We added an idea of our own about which changes should leave the answer alone.”

10. **P2 — The mathematical guarantee is too broad.**  
    “proved that augmentation makes what's learned less jumpy (it reduces variance) when the change truly leaves the answer alone”

    [Chen, Dobriban and Lee](https://www.jmlr.org/papers/volume21/20-163/20-163.pdf) require stronger distributional symmetry and additional assumptions for particular learning guarantees. Preserving a label alone is insufficient. Moving centered digits changes their position distribution.

    **Rewrite** “Under certain mathematical conditions, averaging over transformations can reduce variation in estimates. Keeping the correct label is important, but doesn't guarantee an improvement.”

11. **P2 — The challenge can make a sound choice feel like failure.**  
    “Can you get the outer ring to 80% on average, with the middle still at 90% or more?”

    Even the intended two-nudge recipe misses in three of twenty runs. That warning is buried in optional science.

    **Rewrite** “Close but missed? Keep your recipe and try New run. Even a sensible recipe sometimes falls just short.” Show both target percentages beside the live results.

12. **P3 — The backpropagation comment reverses the direction.**  
    “How each number should move to make the right digit's share bigger”

    `blame()` accumulates the cross-entropy gradient. The optimizer subtracts an adapted gradient-based step.

    **Rewrite** “Work out how each number affects the error. The optimizer uses these gradients to try to reduce it.”

13. **P3 — The history claims an unsupported first.**  
    “before anyone had a name for it” and “check that every one still looks like what it says it is.”

    [Tangent Prop](https://proceedings.neurips.cc/paper/1991/file/65658fde58ab3c2b6e5132a39fae7cb9-Paper.pdf) explicitly discussed invariance years earlier. [Yaeger and colleagues](https://papers.neurips.cc/paper/1250-effective-training-of-a-neural-network-character-classifier-for-word-recognition.pdf) inspected a sample.

    **Rewrite** “The team tested how much warping helped, then inspected examples by eye to see whether the handwriting still looked natural.”