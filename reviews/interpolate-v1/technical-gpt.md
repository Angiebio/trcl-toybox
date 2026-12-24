# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The smoothing challenge can reward the opposite lesson or become impossible.**  
   “Find the wobbly day's curve within 0.8 of her real rhythm, closer than any curve through every dot can get.”

   I tested all 200 simulated days. On 68, exact interpolation can earn this badge. On 44, no available setting earns it. Day 29 scores 0.586 without smoothing. Day 30's best score is 0.996. The scoring code checks the error alone.

   **Rewrite and implement:** “Use a leash or fewer bumps to beat today's best through-the-dots score.” Calculate that benchmark for each day and require actual smoothing.

2. **P1 — The central explanation of conditioning is mathematically wrong.**  
   “Shaky means a tiny change to one dot could be magnified more than a million times in the weights.”

   The [matrix condition number](https://netlib.org/lapack/lug/node83.html) describes worst-case relative sensitivity in the square system. A particular dot's absolute amplification is a different quantity. At 4 hours, the condition number is 1,043,492, while the demonstrated nudge gives an amplification of about 52,042. With ridge, the code measures the augmented system's conditioning.

   **Rewrite:** “Shakiness warns how sensitive the weight calculation can be. Nudge shows what actually happens when we change one reading.”

3. **P1 — Learners could mistake a weight for its dot's height.**  
   “Each bump gets a weight, chosen so the total passes through its dot.”

   All weights are solved together. At 2 hours wide, the exact 3 am reading is 2.92, yet its weight is −0.45. The distinction between a positive Gaussian activation and its signed contribution deserves an explicit demonstration.

   **Rewrite:** “Each bell starts at height 1. Its weight stretches it or flips it below zero. I choose all twelve weights together so their orange sum passes through every dot.”

4. **P1 — The guide teaches an absolute rule about noisy data.**  
   “passing through every dot is right for exact data and wrong for noisy data”

   Exact readings still leave uncertainty between observations. Interpolation can generalize well with noise, and excessive smoothing can erase genuine structure. The 200 wins also depend on choosing settings using the hidden truth.

   **Rewrite:** “When readings wobble, fitting every wobble can hide the underlying rhythm. Try smoothing, then check whether it helps on readings you held back.”

5. **P1 — The challenge describes a stronger accuracy guarantee than the code tests.**  
   “stays within 0.1 of her real rhythm”

   The score is root-mean-square error across 480 sampled times. At 1.5 hours, the winning score is 0.0969, yet the largest sampled miss is 0.577. The display rounds that winning score to 0.10. Similarly, a small nonzero miss can display as 0.00.

   **Rewrite:** “Get the typical miss below 0.100 points.” Show three decimals near thresholds and distinguish tiny misses from exact matches.

6. **P2 — Extrapolation quietly drives a major result.**  
   “That polynomial is Toy 5.1's too-good curve, off her real rhythm by 3.83 here.”

   The first reading is at 1 am and the last at 11 pm. The polynomial's error falls from 3.83 to **0.63** when evaluated between those readings. The two midnight labels also invite an assumption that the curve wraps around, although the mathematics treats the endpoints independently.

   **Rewrite:** “Between the readings, its typical miss is 0.63. Including the two hours beyond them raises that to 3.83. That's called extrapolation.” Shade those two margins.

7. **P2 — Equal numbers of equations and weights don't guarantee a solution.**  
   “there are exactly as many weights as dots, so the weights can be chosen to pass through every dot.”

   Square systems can be singular. The distinctive guarantee here comes from Gaussian bumps centred at distinct input locations, with positive width and no penalty.

   **Rewrite:** “These particular bells have a useful property. With one centred at each different reading time and no leash, exactly one set of weights fits all the dots.”

8. **P2 — The leash needs an underfitting demonstration.**  
   “Raise the leash a notch at a time. Watch 'off my real rhythm', the weights, and the shakiness.”

   On day 28 at 3 hours, the first notch improves the error from 1.48 to 0.73. The strongest leash makes it 2.86. A newcomer could easily conclude that smaller weights always mean better predictions.

   **Rewrite:** “Keep going past your best score. Can the weights get calmer while the curve gets worse? What happened to my two busy times?”

9. **P2 — The opening prediction offers a false choice.**  
   “Before each move of the slider, one of you guesses: smoother, or shakier?”

   Both can happen together. Every Gaussian sum here is mathematically smooth. The visible valleys and numerical sensitivity are separate properties.

   **Rewrite:** “One of you guesses whether the valleys will fill in. The other guesses whether the weights will get more sensitive. Move the slider and swap!”

10. **P2 — The polynomial needs a degree qualification.**  
    “the one polynomial that passes through all twelve dots”

    Infinitely many polynomials pass through twelve distinct points. Uniqueness requires the degree restriction. The Gaussian limit was also established in subsequent [work by Schaback](https://num.math.uni-goettingen.de/schaback/research/papers/MIbPaRBF.pdf).

    **Rewrite:** “As the bells flatten, the curve approaches the unique polynomial of degree at most 11 through these twelve dots.”

11. **P2 — The gauge caption contradicts its scale.**  
    “Each mark is ten times the last.”

    The actual marks are 1, 10², 10⁴ and so on. Each successive mark represents a hundredfold increase.

    **Rewrite:** “Each mark is 100 times the previous one. Two steps take you from 1 to 10,000.”

12. **P3 — The goal arrives early, but the first action is buried on phones.**  
    “Then find out what to do when the dots wobble.”

    A newcomer sees the goal early enough on both screens — adjust bump width to connect exact readings reliably, then recover the underlying rhythm from noisy readings. On the phone, however, the entire first screen passes without showing the experiment, and five technical terms precede the first move.

    **Rewrite:** “Start by widening the little hills until the gaps fill in. Then see what happens when Siggy's readings wobble.” Move the terminology below the first interaction.