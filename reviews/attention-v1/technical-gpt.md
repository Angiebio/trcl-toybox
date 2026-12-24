# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The goal conflates attention with understanding.**  
   “Your goal: aim the word ‘it’ so it looks at the word it means, in three versions of one sentence.”  
   The goal appears early enough on desktop and phone, but implies a single correct referent and encourages reading attention shares as probabilities of meaning. The learner supplies the interpretation.  
   **Rewrite:** “Aim the orange arrow to give the mouse more attention for ‘squeaked,’ Siggy more for ‘hungry,’ and both a share for ‘fast.’ Watch how that changes the mixture of information.”

2. **P1 — The explanation of context-dependent queries skips the essential mechanism.**  
   “That's how the same word can ask different questions in different sentences.”  
   Applying the same learned matrix to identical input vectors produces identical queries. Here, “it” even occupies the same position each time. Earlier contextual processing can make its representation differ. A causal language model cannot see the subsequent ending at that position. [Transformer paper, §3.2.3](https://arxiv.org/pdf/1706.03762)  
   **Rewrite:** “Earlier layers can mix surrounding words into each word’s numbers. A later layer can then give ‘it’ a different query. Here you supply that context yourself.”

3. **P1 — Increasing query length is described incorrectly.**  
   “Keep the query pointing the same way but make it longer, and every score grows in step.”  
   Negative scores decrease, zero scores stay zero, and tied favorites remain tied. At the starting setting, doubling the query changes Siggy’s score from −1.35 to −2.70. The code comments repeat the error.  
   **Rewrite:** “Double the arrow’s length and every score doubles. Positive scores rise, negative ones fall, and the biggest scores pull farther ahead.”

4. **P2 — Direction alone does not determine the winner.**  
   “Arrows pointing the same way score high.”  
   The keys have unequal lengths. In “squeaked,” aiming exactly along the “it” key at (1.2, −0.6) gives itself 1.80 but “squeaked” 2.28. This undermines the compass intuition unless explained.  
   **Rewrite:** “Direction and length both matter. A longer key pointing almost your way can beat a shorter key pointing exactly your way.”

5. **P2 — The output caption misreads a plurality as a majority.**  
   “mostly squeaked's value, with 0.27 of its attention.”  
   The other values jointly receive 73%. The star represents a weighted average, and each value’s coordinates also affect where it lands.  
   **Rewrite:** “‘Squeaked’ gets the largest single share, 0.27. The other six words together get 0.73. All seven help position the star.”

6. **P2 — The value analogy assigns meaning to an arbitrary coordinate origin.**  
   “On its own, ‘it’ carries almost nothing (its value is near the middle).”  
   A small vector here is a design choice. Moving every value by the same amount would move the entire mixture without changing any attention shares.  
   **Rewrite:** “We put the value of ‘it’ near the center so you can easily see the star move toward other words.”

7. **P2 — The history overclaims an invention date.**  
   “It began in 2014, in machine translation.”  
   Neural attention predates 2014. [Graves’s 2013 handwriting work](https://arxiv.org/pdf/1308.0850) already used a learned soft window. The guide also groups Mnih’s sampled visual glimpses under soft focusing.  
   **Rewrite:** “In 2014, Bahdanau, Cho and Bengio brought soft attention to neural machine translation. Earlier networks had explored related ways of focusing.”

8. **P2 — A bonus exercise can be impossible.**  
   “Find a query where ‘it’ looks mostly at itself.”  
   Across all 3,721 settings for the default “squeaked” ending, the maximum self-share is approximately 0.379. Learners seeking a majority can never succeed.  
   **Rewrite:** “Switch to ‘was hungry.’ Can you give ‘it’ more than half the attention?”

9. **P2 — Rounding can contradict the central experiment.**  
   “Make the query as short as you can. What happens to the shares?”  
   At (0, 0), all seven shares equal 1/7, but the rounding method displays five 0.14s and two 0.15s. Learners may infer a hidden preference. Equal scores can also display unequal shares during the split challenge.  
   **Rewrite:** “At zero, every word gets exactly the same share. Some printed numbers differ by 0.01 because we make the displayed total equal 1.00.” Show this beside the bars.

10. **P2 — Practice can look like failure.**  
    “From here on, your finds count.”  
    This arrives at step six. Following step one precisely can give the mouse 0.79, exceeding the displayed target while progress remains zero.  
    **Rewrite:** Display “Practice — challenges begin at step 6” in place of the progress counter throughout steps one through five.

11. **P2 — The opening overloads beginners before their first action.**  
    “A query, keys, scores, shares from the same softmax as Toy 1.5, and a weighted mix.”  
    Five unfamiliar concepts precede play. On the phone, even the example sentence is partly below the fold. Step one also says “Watch the bar under ‘mouse’ grow,” although the bars are above the words.  
    **Rewrite:** “Who squeaked? Drag the orange arrow toward ‘mouse’ and watch the bar above it grow.” Put the sentence immediately before Start and introduce terminology during play.

12. **P2 — The Transformer explanation confuses two meanings of length.**  
    “Toy 12.2 divides by the square root of the key's length.”  
    The code correctly uses the number of coordinates. The tour has already taught learners that length means geometric magnitude. “A whole network out of attention” also obscures the Transformer’s feed-forward layers. [Original architecture](https://arxiv.org/pdf/1706.03762)  
    **Rewrite:** “Transformers combine attention with other layers. They divide each dot product by the square root of the number of coordinates in a key.”

13. **P3 — The doubling example exceeds the controls.**  
    “for the query (1.2, 2.0) in ‘squeaked’, the mouse's share goes from 0.85 to 0.99”  
    The calculation works, but doubling requires Up = 4.0, beyond the slider maximum of 3.0.  
    **Rewrite:** “Try (0.6, 1.0), then double it to (1.2, 2.0). The mouse’s share rises from 0.56 to 0.85.”