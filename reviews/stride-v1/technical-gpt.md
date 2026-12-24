# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Leftover room and skipped squares are different problems.**  
   “When (n + 2p − k) isn't a multiple of s, the last squares are never looked at: the floor in the formula.”

   Across all 360 allowed settings, 56 have a remainder yet cover every real picture square, including the opening example. Another 28 divide evenly yet leave holes because the step exceeds the window width. The quoted [Dumoulin and Visin explanation](https://arxiv.org/pdf/1603.07285#page=15) concerns an unpadded input.

   **Rewrite** “Only whole steps count. Leftover space at the far edge might be picture or just padding. And if the step is wider than the window, it can jump over squares in the middle even when the steps fit perfectly.”

2. **P1 — The padding shortcuts omit essential conditions.**  
   “the map is n − k + 1 wide.”  
   “padding that keeps the size” — “p = (k − 1) / 2”  
   “giving n + k − 1”

   All three width claims need stride 1. The middle rule also requires an odd window for equal whole rings. Step 6 itself produces width 3 where the first shortcut predicts 6. Correct the table, science notes and helper guide.

   **Rewrite** “These shortcuts assume steps of 1. No padding gives width n − k + 1. For an odd-width window, (k − 1)/2 rings preserve the width. Full padding gives width n + k − 1.”

3. **P1 — Distinguish width from total output squares.**  
   “6 spots, so 6 squares of map.”  
   “A step of 2 gives the same map as a step of 1 with every other spot thrown away”

   The first map contains 36 squares. The second description suggests discarding half, whereas stride 2 operates independently across and down.

   **Rewrite** “Six stops across and six down make a 6-by-6 map, with 36 squares. Change only the step to 2. Keep rows 1, 3 and 5 and columns 1, 3 and 5 of that map. Their crossings give 9 squares.”

4. **P2 — Define the goal’s unfamiliar noun immediately.**  
   “Your goal: predict how many squares wide the map will be, for any picture, window, padding and step, before the window slides.”

   The learner must predict the output width from four settings before sliding, and that goal appears early enough on desktop and phone. But newcomers encounter “map” without a definition, and Toy 9.1 is marked “coming.” On the phone, the illustration is below Start.

   **Rewrite** “Every stop of the orange window puts one ink count into a new grid called the map. Your challenge is to predict how many boxes go across one row before you press Slide. The ink changes the numbers. The stops decide the size.”

5. **P2 — The prediction buttons resemble answer choices.**  
   “Predictions: 1 2 3 4 5”  
   “Make a guess in your head.”

   The five outlined numbers immediately below Slide look like choices for the current prediction. The very first answer, 6, is missing. A learner can reasonably conclude they misunderstood the task.

   **Rewrite** “Challenge progress · 0 of 5 rounds solved.” Label each button “Round 1,” etc., or hide this strip until the challenge begins. During the tour, display “Say your guess aloud, then press Slide.”

6. **P2 — Coverage counts can be mistaken for ink values or importance.**  
   “Each number here says how many times the window looks at that square.”  
   “My edges hardly count!”

   The mid-tour picture replaces binary ink with numbers up to 4 while the filter still sums the original ink. Learners may think those numbers are being added. Frequency also cannot establish a pixel’s importance in a learned network.

   **Rewrite** “These numbers count visits during the whole slide. Underneath, ink is still 1 and paper is still 0. The map counts ink at each stop. More visits give a square more chances to contribute. In a trained filter, the weights matter too.”

7. **P2 — Explain all 15 missed squares.**  
   “my last column is never looked at at all.”  
   “Corner square: looked at 1 time.”

   Step 6 visibly hatches the bottom row too. Only the top-left corner receives one visit. The other three receive none.

   **Rewrite** “The last column and bottom row both get missed. They share one corner, so that’s 8 + 8 − 1 = 15 missed squares. The top-left corner gets one visit. The other three get zero.”

8. **P2 — Work through padding and stride together before testing them.**  
   “Padding, then room, then whole steps, then the first spot.”

   The tour teaches these operations separately but never demonstrates their combination numerically before Round 5. Return to the opening puzzle after Step 6.

   **Rewrite** “Remember the 10-wide picture? One ring adds a square on each side, making 12. The 3-wide window has 9 squares of room. Four whole steps of 2 fit. Count the starting spot too. That makes 5 across.”

9. **P2 — Separate training data from test data.**  
   “trained a network to read handwritten zip codes: 9,298 digits”

   The [1989 paper, §2.1](https://henriquetmaia.github.io/pdf/papers/lecun1989.pdf#page=2), distinguishes 7,291 training examples from 2,007 test examples. The task was recognizing individual digits already separated from their neighbors.

   **Rewrite** “The researchers collected 9,298 individual handwritten ZIP-code digits. They trained the network on 7,291 and saved 2,007 to test how well it recognized unfamiliar examples.”

10. **P2 — Present the historical padding calculation as a reconstruction.**  
    “Each of its feature maps was 8 by 8. The paper doesn't say how far the background reached, but the size rule can work it out”

    Only the first hidden layer’s maps were 8×8. The next layer’s were 4×4. Two symmetric rings reproduce the first output size, but asymmetric padding of one square before and two after also works. The output dimensions alone cannot establish the historical placement.

    **Rewrite** “The first layer had twelve 8-by-8 maps. Can our equal-ring rule reproduce that size? Two rings work. The paper describes the background value without specifying the exact border arrangement.”

11. **P3 — Distinguish padding thickness from padding value.**  
    “PADDING · rings of pretend paper, always 0 (zero padding, p)”

    A beginner can read this as saying that *p* is always zero, directly above controls offering one or two rings.

    **Rewrite** “Padding · How many rings should we add? Every added square contains 0. The number of rings is called p.”