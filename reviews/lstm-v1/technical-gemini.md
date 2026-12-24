# technical · gemini-4-carbon-high via agy

**Goal:** The learner must tune an LSTM cell’s forget, input, and output gates so one five-dial setting remembers the latest squeak (+1) or woof (−1) across five 40-step noisy tapes—a goal newcomers see immediately above the fold ([first-screen.png](packet/first-screen.png)), though “three gates” and “forty steps of rustling” clash with the five dials and 39-rustle tapes below.

1. **P1**
   - **Quote:** `"Here you set the gates by hand for two kinds of sound. In a real LSTM, each gate is a tiny neuron of its own that looks at the sound and the last answer and works out how open to be, and learning sets its pulls."`
   - **Problem:** Throughout the toy, “the sound” is a scalar $x_t$ (+1 squeak, −1 woof, $\approx 0$ rustle). One sigmoid neuron $\sigma(w x_t + r h_{t-1} + b)$ is monotonic in $x_t$ and cannot solve these five tapes: opening `write` at $x_t=-1$ after a squeak ($h_{t-1}>0$, Tape 3) while shutting at $0$ requires $w_i<0$, whereas opening at $x_t=+1$ after a woof ($h_{t-1}<0$, Tape 4) while shutting at $0$ requires $w_i>0$ (likewise for `keep`, and at $h_0=0$). Claiming one neuron fires at both $\pm 1$ and shuts at $0$ teaches a 1D-XOR linear-separability falsehood (which “How this toy simplifies” quietly sidesteps by substituting an `"is this a squeak or a woof?"` feature).
   - **Rewrite:** `"Here you set gates by hand for loud sounds (±1) versus rustles. A real LSTM needs loudness/two-channel inputs or multiple cells so sigmoid gates treat both +1 and −1 differently from 0, with training learning their weights and biases."`

2. **P1**
   - **Quote:** `"In The Forgetting Problem, a memory held by a pull of 1.5 kept only 1 in 3.76 quadrillion over the same 40 steps."`
   - **Problem:** Reverses forward memory retention and backward gradient flow. With self-weight 1.5 ($h_t=\tanh(1.5 h_{t-1})$), forward memory *stays* latched near $\pm 0.86$ across 40 steps; what shrinks to $1\text{ in }3.76\times 10^{15}$ ($\approx 0.394^{39}$) is the *backward gradient* (`"passed back"` in “What just happened”) where `tanh` is flat.
   - **Rewrite:** `"In The Forgetting Problem, a weight of 1.5 held the memory forward—but where tanh is flat, passing back only 1 in 3.76 quadrillion of a learning nudge."`

3. **P1**
   - **Quote:** `"With every tape right, look at the bottom row on tape 3 (a squeak, then a woof at step 20). Why does step 1 matter exactly 0 at the end? Is that a bug, or the forget gate doing its job?"`
   - **Problem:** Step 5 says `"Turn keep, on a squeak or woof, down"`—not to `0`. In 146 of 188 winning settings (78%), that dial sits at `0.05–0.40`, making Tape 3’s step 1 matter `0.05–0.40`, not `0`.
   - **Rewrite:** `"Set keep on a squeak or woof to 0 and check tape 3's bottom row. Why is step 1 now 0—and why isn't it when keep is 0.20?"`

4. **P1**
   - **Quote:** `"so my answer is 0.22. Not sure enough."` / `"Set show to 0.5. Can she ever be sure, however full the belt?"`
   - **Problem:** The `±0.5` cutoff (`≥ +0.50` squeak, `≤ −0.50` woof) hides in optional notes (`"And “sure past ±0.5” is our rule"`), leaving Steps 2–3, the challenge ([challenge.png](packet/challenge.png)), and the `show = 0.5` riddle ungrounded. Calling $h_t$ `"her answer"` and `|h|<0.5` unsure also conflates an internal hidden state with a final decision; real networks feed $h_t$ to a readout layer that can scale `0.4` into a confident prediction.
   - **Rewrite:** Mark `±0.5` lines on the answer bars ([sigmoid-step.png](packet/sigmoid-step.png)) and add under the dials: `"Toy rule: squeak at ≥ +0.50, woof at ≤ −0.50. (Real networks use a separate readout layer to turn h into a decision.)"`

5. **P1**
   - **Quote:** `"each chip is a gate, a multiplication by a number from 0 (shut) to 1 (open), with a green fill to match."` / `"Each step: belt = keep × belt + write × tanh(2 × sound). Her answer = show × tanh(belt)."`
   - **Problem:** In [sigmoid-step.png](packet/sigmoid-step.png), step 1 omits `+1.00` under the mouse, and chips imply pure multiplication (`0.48 × 0.5` → `0.22`; Step 2’s `−4.56 × 0.5` → `−0.50`; Step 4’s `0.96 × 1` → `0.75`). Omitting squashing from the diagram and tour makes screen arithmetic look broken and hides why writes/outputs squash while the belt stays unsquashed; `tanh` then appears cold with zero plain-English gloss anywhere on the page.
   - **Rewrite:** Label squeaks/woofs `+1.00`/`−1.00`, add S-curve badges before `write` and `show`, and add: `"tanh is an S-curve squashing numbers into −1 to +1, keeping writes and answers bounded while the belt stays unsquashed."`

6. **P2**
   - **Quote:** `"keep at 1, nothing written	∂ct/∂ct−1 = 1	the constant error carousel (CEC)"`
   - **Problem:** Conflates constant belt value ($c_t=c_{t-1}$, needing $f_t=1$ and $i_t g_t=0$) with unit gradient ($\partial c_t/\partial c_{t-1}=1$, needing only $f_t=1$). Because $c_t = f_t c_{t-1} + i_t g_t$ is additive, writing leaves $\partial c_t/\partial c_{t-1}$ unchanged.
   - **Rewrite:** `"keep at 1 (even when write adds to the belt) | ∂ct/∂ct−1 = 1 | the constant error carousel (CEC)"`

7. **P2**
   - **Quote:** `"ft, it, ot = σ(W xt + R ht−1 + b), one set of pulls each"` / `"In a real network each of these is a list of numbers, and the multiplications are number by number."`
   - **Problem:** $W, R$ are matrices and $W x_t, R h_{t-1}$ are matrix-vector products; only `·` belt/output multiplications are elementwise. Calling $(W, R, b)$ `"pulls"` (used six times, never defined) also lumps weights with bias $b$, leaving `"starting the forget gate's bias at 1"` unanchored.
   - **Rewrite:** `"Each gate has weights W, R (pulls from input and last answer) and bias b (resting openness). Gates, belt and answer are number lists: W xt and R ht−1 use matrix multiplication; · belt multiplications go number by number."`

8. **P2**
   - **Quote:** `"Your goal: set the three gates on Siggy's memory belt so she remembers the last squeak or woof across forty steps of rustling grass."` / `"three gates, each a dial from 0 (shut) to 1 (wide open)."`
   - **Problem:** Step 1 promises three dials, yet five sliders appear ([sigmoid-step.png](packet/sigmoid-step.png)), unexplained until Step 6. Also, the goal and card (`"A SQUEAK, THEN FORTY STEPS OF RUSTLING"`, [phone.png](packet/phone.png)) imply 41 steps, whereas tapes have 40 total (39 rustles; Step 5’s `0.135` is $0.95^{39}$, not `"after 40 steps"`).
   - **Rewrite:** Use `"across a forty-step tape"`, `"A SQUEAK, THEN 39 STEPS OF RUSTLING"`, `"after 39 rustles"`, and add in Step 1: `"Keep and write each split into two dials—squeak/woof versus rustle—plus one for show."`

9. **P2**
   - **Quote:** `"On the way back, the belt multiplies by keep and nothing else, no slope. Keep is 1, so step 1 matters 1."` / `"Hmm. I can't remember. answer −0.15 · belt −0.32"`
   - **Problem:** Step 4 introduces `"On the way back"` before learning appears (Step 6), and `"matters at the end"` shows `1` even when `write=0` or `show=0`. Meanwhile, steps 18–40 (including Tape 3’s step-20 woof) sit off-screen without labeling Siggy’s readout `"at step 40"`, and Step 5 silently jumps `keep` from `0.50` to `1.00`.
   - **Rewrite:** Preface Step 4 with `"To learn from step 40's mistake, training sends blame backward..."`, label the readout `"At step 40: ... (Jump to end →)"`, and announce Step 5’s preset (`"Switching to Tape 3 with both keep dials at 1..."`).

10. **P3**
    - **Quote:** `"Toy 8.4 · Aggarwal §8.5–8.6"` / `"Take me to the challenge"`
    - **Problem:** GRUs (§8.6) get only an eight-word aside; and `"Take me to the challenge"` ([challenge.png](packet/challenge.png)) sits *inside* the challenge list below the dials.
    - **Rewrite:** Change to `"Toy 8.4 · Aggarwal §8.5"` (or add a brief GRU bridge in `"What just happened"`) and rename the button `"Jump up to the dials"`.
