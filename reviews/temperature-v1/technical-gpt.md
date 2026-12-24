# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Scores, probabilities and decisions are getting conflated.** “And the shares themselves are a score, not a promise.” The table already calls something else a score. More importantly, a learner could reasonably expect a word with a 60% share to win 60% of the time under either picking rule.  
   **Rewrite:** “Scores are the numbers in my table. Softmax turns them into shares. With the dice, a 60% share means about 60 wins in 100 tries. With ‘Always the top’, the biggest share wins every time. Neither tells you whether a statement is true.”

2. **P1 — The displayed probabilities teach a false mathematical relationship.** “Shares add up to 1, as printed (a 0.00 is a sliver, never zero).” After “Siggy”, “the” and “yarn” both score −2.5 and both have probability 0.002472, yet the screenshot prints 0.01 and 0.00 respectively. Forcing rounded numbers to sum to one makes identical scores appear to produce different probabilities.  
   **Rewrite:** “Shares add up to 1 before rounding. A share below 0.01 is shown as <0.01.” Round independently and reserve “cut” for excluded words.

3. **P1 — The first instruction points to an unavailable-looking control.** “Start by pressing ‘Next word’.” Newcomers see the goal early enough on both screens — help Siggy escape repetition while writing something lively and sensible by changing how she chooses words. But the visible button says “Start”, and the tour introduces another button called “Next”. The phone adds a paragraph of terminology before play.  
   **Rewrite:** “Press Start to meet Siggy. Then press Next word to help her write.” Move the technical overview below the first interaction.

4. **P2 — The defining simplification arrives too late.** “I'm writing a sentence one word at a time, the way a chatbot does.” The tour never explains that Siggy remembers only the last word. That limitation explains why her greedy loop is inevitable once she revisits a word.  
   **Rewrite:** “I look only at my last word to decide what could come next. Chatbots can use much more of the conversation, and their pieces of text, called tokens, can be shorter than words.”

5. **P2 — The picture mixes two different moments.** “The ruler her last word was rolled on” and “Share · of the next ruler”. Before play there is no last roll. During greedy play there is no roll at all. After sampling, the bars and ruler can legitimately disagree.  
   **Rewrite:** Use changing labels — “Chances for the next word”, “Last roll, after ‘Siggy’”, and “Next chances, after ‘chased’”. For greedy picks, say “Biggest share chosen. No dice used.”

6. **P2 — The challenge measures rarity as a substitute for sense.** “One that's sensible but that always-the-top could never write.” “Siggy napped in the mouse.” passes the stated no-long-shots test. A learner could conclude that locally probable words guarantee coherent writing.  
   **Rewrite:** “Finish without any dotted words. Now read it aloud. Does it actually make sense? Can you find one that earns the tick but sounds ridiculous?”

7. **P2 — The long-shot definition needs its missing conditions.** “Long shots, words with a share under 0.05 at temperature 1, are underlined with dots.” After “chased”, “yarn” has a baseline chance of 4.17% but gets 26.89% with temperature 3 and top-2. Its dots will look like a mistake.  
   **Rewrite:** “Dots mean this word had less than a 5% chance after that particular word, at temperature 1 with every word allowed. The dots stay even when you change the odds.”

8. **P2 — The temperature experiment can produce identical repetitions.** “Turn the temperature up to 4 and finish a few sentences. Then try 0.5.” Start over repeats the seed. Changing temperature also leaves greedy choices unchanged.  
   **Rewrite:** “Choose Roll the dice and Every word. Finish at 4. Press Start over and try the same dice at 0.5. Now press New dice and compare another pair.”

9. **P2 — Nucleus sampling needs a worked example.** “So a hot temperature makes the nucleus wider: more words are needed to reach the same p.” The count grows in steps and can stay unchanged. After “the”, at p = 0.5, both temperatures 1 and 2 keep two words. The displayed post-cut shares also conceal how the threshold was reached.  
   **Rewrite:** “At temperature 1, ‘yarn’ gets 44% and ‘mouse’ gets 29%. Together they pass 50%, so keep both. Warmer settings can make us keep more words.” Show the running total before rescaling.

10. **P2 — Top-p has an endpoint bug.** `sum < p - 1e-12` permits an early stop at p = 1. At temperature 0.2 after “Siggy”, the supplied function drops “moon” and “spoon” despite their positive shares.  
    **Rewrite:** Change the guard to `if (p !== null && p < 1)` so p = 1 imposes no nucleus cut.

11. **P2 — The helper gives incorrect necessities.** “runaway needs a hot temperature with nothing cut; hot but tidy needs a cut”. The page's own 9% and 3% results disprove these requirements.  
    **Rewrite:** “Heat and no cut make Runaway easier. For Hot but tidy, try a cut to improve your chances. Either can happen without those hints.”

12. **P2 — The stopping rule is ambiguous.** “Every sentence starts "Siggy" and ends at "." or after 12 words.” Both long examples contain 13 words including Siggy, while the challenge explicitly counts her.  
    **Rewrite:** “Siggy starts you off. She can add up to 12 words. Only a full stop counts as finishing.”

13. **P3 — The moon hunt is disproportionately tedious.** “Find a dice seed that writes ‘Siggy chased the moon.’ at temperature 1.” With no cut, the complete sequence has roughly a 0.49% chance per independent run, averaging about 205 attempts.  
    **Rewrite:** “Pause after ‘the’. What chance does ‘moon’ have? Turn up the temperature and see how it changes.” Offer a replay seed for the complete example.

14. **P3 — The batching example invites a mistaken causal explanation.** “Their example of an operation whose answer depends on its neighbours is batch normalization, from Toy 4.8.” [Thinking Machines Lab](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) uses batch normalization hypothetically. Its demonstrated mechanism involves arithmetic changing with batch size.  
    **Rewrite:** “Changing the batch size can change the order of calculations. Tiny rounding differences can flip a close decision, and the next words can then diverge.”