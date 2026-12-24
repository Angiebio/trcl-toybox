# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The goal promises too much.** “Your goal: rub out part of a picture Siggy remembers, and watch her rebuild it.” “Rub out half of one, and she'll still find it.”

   Newcomers see the goal early enough on both desktop and phone, but the intended experiment is to damage a picture and discover whether the network recovers it. I erased exactly half the face’s ink in a particular pattern and got the mouse in all 500 shuffled trials.

   **Rewrite:** “Rub out part of a picture. Can Siggy rebuild it? Guess what she'll remember, then find out.”

2. **P1 — The code breaks its tie rule.** “A vote of exactly 0 leaves it as it is.”

   Floating-point addition creates false votes. With only fish and heart stored and a blank cue, row 2, column 8 has 38 equal positive and 38 equal negative contributions. The supplied JavaScript returns approximately +6.94 × 10⁻¹⁸ and flips the square without lowering its mathematical energy.

   **Fix:** Accumulate integer link totals, decide updates using integer votes, and divide by 100 when reporting links, votes and energy. Rewrite the table’s `sign(hᵢ)` entry to explicitly preserve ties.

3. **P1 — Negative weights are taught backwards.** “If they match in a picture, both ink or both paper, their link gets a little stronger; if they differ, a little weaker.”

   Moving from −0.01 to −0.02 strengthens the tendency to disagree. Learners need the distinction between direction and strength before interpreting the votes.

   **Rewrite:** “Each match adds 0.01 to the link. Each difference subtracts 0.01. A positive link votes to copy the other square’s colour. A negative link votes for the opposite. The farther from zero, the stronger the vote.”

4. **P1 — Storage and stability are conflated.** “My pictures sit at the bottoms of valleys.” “Every stored picture's negative is stable too.”

   With the original three plus fish and heart, five fish squares and three heart squares oppose their own pictures. Their negatives are equally unstable. [Hopfield’s original symmetry statement](https://faculty.washington.edu/seattle/Neural-Nets/Hopfieldpaper.pdf) explicitly starts with a stable state.

   **Rewrite:** “Storing a picture changes the links. Sometimes the picture still won't stay put. Whenever a picture does hold still, its negative holds still too.”

5. **P1 — The convergence guarantee is overstated.** “Every flip lowers the energy, so the picture has to settle somewhere.” “The guarantee needs all three things.” “An energy that every update lowers.”

   The summary omits the update mode. Unchanged visits leave energy unchanged. Zero self-links are sufficient but stronger than necessary for convergence, as [Bruck’s theorem](https://www.paradise.caltech.edu/CNS188/bruck90-conv.pdf) shows.

   **Rewrite:** “With our symmetric links, no self-links and one square updated at a time, every flip lowers energy. Eventually a whole pass changes nothing. Update everything together and two pictures can alternate forever.”

6. **P2 — The challenge hint can fail even after perfect recall.** “Rub out half of my face and press Remember.”

   Erasing the top five rows changes only 28 squares, below the required 30. Three Smudges can also revisit squares and undo changes.

   **Rewrite:** “Choose my face with Use as cue. Erase the left five columns. That's 32 changed squares. Now press Remember.” Display a live count of differences from the original.

7. **P2 — Erasing sounds like withholding information.** “Rub out a big piece of it with the eraser.”

   Paper is an active −1 vote. The network receives a complete picture, including the erased area, and can change even the surviving ink. This matters when comparing the toy with filling in genuinely missing data.

   **Rewrite:** “The eraser turns ink into paper. Paper gets a vote too! When I remember, any square can change.”

8. **P2 — The ghost explanation turns a possibility into a theorem.** “The ghosts are blends.” “A picture that is also a valley, a shallower one.”

   Majority mixtures needn't be stable. Store mouse, fish and heart, then take the majority of mouse, negative fish and heart. Eleven squares oppose that mixture.

   **Rewrite:** “A ghost is an unexpected resting picture. Some ghosts are blends. With our starting three, taking the majority colour at each square makes one.”

9. **P2 — The flicker experiment is unlikely to work.** “Press Remember from static, a few times. Does she always settle?”

   At the reported 24 flickers in 2,000 trials, five independent attempts have roughly a 94% chance of missing the phenomenon entirely.

   **Rewrite:** “Keep the starting three pictures. Choose All at once, press Clear, then ink just row 1, column 3. Press Remember.” I verified that this cue alternates between two pictures differing in 46 squares.

10. **P2 — The votes demonstration risks teaching the wrong visual connection.** “The orange square is the one being asked. The map shows every other square's vote for it.”

    The guide says the map follows the dashed green square. These can be different squares.

    **Rewrite:** “Orange shows which square I'm visiting. The dashed green outline shows whose votes you're inspecting. Tap a square to move the outline.” Label +0.07 as a signed total, not a probability.

11. **P2 — Capacity changes meaning mid-lesson.** “About 14 for every 100 squares, with a few squares wrong.” “Watch the ‘holds still’ marks.”

    The [large-network estimate](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.1530) permits errors. The shelf tests exact stability. The [exact-recovery formula](https://authors.library.caltech.edu/records/q92rz-95p89) is asymptotic, so “under 11 for N = 100” invites a misleading numerical prediction.

    **Rewrite:** “Scientists count capacity in different ways. Here we're asking a particularly strict question. Will every stored picture stay exactly unchanged?”

12. **P2 — The description of the pictures is inaccurate.** “They're mostly paper with a blob of ink in the middle.”

    The face has 64 ink squares, the heart 52 and the mouse 50. Shared structure and a preference for paper are distinct properties.

    **Rewrite:** “Our pictures share shapes and positions. The fish and heart match in 77 of their 100 squares.”

13. **P2 — Repeatability contradicts itself.** “The order she visits squares in changes each time.” “So the same smudge always settles the same way.”

    `settle` receives its ordering from the caller. A seed alone guarantees neither behaviour.

    **Rewrite:** “The same cue and visit order give the same result. A different order can lead somewhere else.” Document when the bench changes its seed.

14. **P3 — The challenge instructions are visually subordinate.** “Three things to find.” The screenshot gives the essential success conditions tiny, faint monospaced text, while optional experiments get considerably larger type.

    **Rewrite:** Put “Change at least 30 squares and recover the original exactly” in normal body-sized text directly beneath the tracker.

15. **P3 — Broken guide metadata.** “Toy No. 7.1, about undefined minutes.”

    An AI helper may repeat this literally.

    **Rewrite:** “Toy No. 7.1.” Omit duration until measured.