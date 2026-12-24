# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think the goal is:** I think we're supposed to help a character named Siggy remember whether she heard a mouse squeak or a dog woof after a bunch of grass rustles by adjusting some dials together—like one of us controls the "keep" dials and the other controls the "write" dials.

2. **How sure I am:** **3** — I get the general idea from the big orange "Your goal" text and the "Playing together?" note, and the mouse-and-grass pictures look like a game, but all the `x0.5` boxes and decimals at the bottom look kind of like a math worksheet, so I'm not totally sure how it actually plays yet.

3. **First thing I would touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
   Move the five sliders so Siggy remembers the last mouse squeak or dog woof at the end of all five 40-step sound tapes at the same time, without letting the rustling grass mess up her memory.

5. **List every word or sentence that confused you, quoting it.**
   - `"LSTM (long short-term memory)"`
   - `"the cell state"`
   - `"In a real LSTM, each gate is a tiny neuron of its own that looks at what it hears (usually as several numbers, so a squeak or woof can look different from a rustle) and at the last answer, and works out how open to be; learning sets its weights."`
   - `"tanh is an S-shaped curve that squeezes any number into −1 to 1; the belt itself is never squeezed."`
   - `"a real network would add a readout layer"`
   - `"Signal along the belt to this step: 1 in 550 billion (of a tiny bit added to the belt here, that much is still on the belt at the end)."`
   - `"a real sigmoid gate gets very close to those ends but never reaches them"`
   - `"The bottom row showed the part that makes this matter for learning. On the way back, the belt multiplies by keep and nothing else"`
   - `"∂ct/∂ct−1 = 1"` and `"the constant error carousel (CEC)"`

6. **In your own words, what did you learn?**  
   I learned that Siggy has a memory "belt" that carries a number from step to step, and three gates—**keep**, **write**, and **show**—that are just numbers from 0 to 1 multiplying things. If you set **keep** to 1 on grass rustles and **write** to 0 on rustles, the rustling grass doesn't erase or overwrite the mouse or dog sound, so Siggy can still remember it 40 steps later. And if you turn **keep** low on a new squeak or woof, the new sound replaces the old one instead of piling up.

7. **What would make you give up and close the page?**  
   - Scrolling down and seeing all the dense math stuff (`tanh(2 × sound)`, `1 in 550 billion`, `∂cT/∂c1`, and giant blocks of textbook paragraphs) makes it feel like a high school or college math worksheet instead of a cat game.
   - The top diagram (`Fig. 1`) has way too many tiny boxes, decimals, and arrows all crammed together on a tablet screen, and having to scroll sideways through 40 steps feels tedious.
   - If I'm playing with Grandpa and we just want to mess with the sliders, seeing `"learning sets its weights"` and `"sigmoid"` right in the middle of the game instructions makes it feel like we're missing some prerequisite class.

8. **One change that would make the goal clearer.**  
   Hide all the `tanh`, `sigmoid`, `signal along the belt`, and `1 in 550 billion` math explanations until *after* you win the five tapes (or put them behind a "Want to see the math?" button), and just say up front: **"Make Siggy ignore the grass and remember the last animal sound on all 5 tapes using the 5 sliders."**
