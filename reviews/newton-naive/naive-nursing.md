# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I think I'm supposed to race two little characters ("Siggies") down a hill to see how one that feels curves gets to the bottom faster than one that only feels slopes, and figure out where that shortcut goes wrong.
2. **How sure I am:** **2 out of 5.** The "hill" part sounds like a game, which makes sense, but words like "Newton's method," "Hessian," "saddle points," and "GD" make me feel like I'm missing a bunch of math or computer stuff I'm supposed to already know.
3. **First thing I would click:** The bright orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
The goal is to test two walkers on three different hills—clicking starting spots on the map and sliding a size dial—to check off four examples: one where the curve-reading walker jumps straight to the target in one step, two where it messes up (stopping on a pass or jumping off the map), and one where the math gets too big to fit on a hard drive.

5. **List every word or sentence that confused you, quoting it.**
- `"learning rate 0.12"` (I don't know what a learning rate is or why it's 0.12.)
- `"the height is the ouch (darker is higher)"` (I don't know what "the ouch" means here.)
- `"Newton's method"`, `"GD"`, `"the Hessian (second derivatives)"`, `"saddle points"`, `"saddle-free Newton"`, `"negative curvature (a negative eigenvalue of H)"`
- `"the gradient"`, `"w ← w − H⁻¹∇L"`
- `"8 multiplications"`, `"settings³ arithmetic steps"`, `"4 bytes a number"` (I don't know what bytes or "settings³" mean in practice, or why I'm supposed to care about multiplications.)
- `"On the double dip, tap a start exactly on the middle line (setting 2 = 0)."` / `"at about 1.0 in setting 1, then 1.2."` (I don't know what "setting 1" and "setting 2" are.)
- `"Pick a hill with the buttons beside Siggy"` (In the screenshot I'm looking at, I don't even see hill buttons beside Siggy, just the map and the dial.)

6. **In your own words, what did you learn?**
I learned that taking a shortcut by looking at how the ground curves can get you to the bottom in one big jump if the hill is a simple, even bowl. But if the ground changes shape—like getting flat far out or having a pass between two dips—that shortcut can make you jump way too far or get stuck on top of the pass instead of going downhill. Also, for really big computer problems, keeping track of all those curve numbers takes up way too much memory, which is why people usually stick to simpler steps.

7. **What would make you give up and close the page?**
Seeing all the math formulas and code (`w ← w − H⁻¹∇L`, `log cosh(x)`, `nabla`, JavaScript code), or getting stuck on the "Too big" dial and not knowing what "bytes" and "one-terabyte drive" have to do with the cat game. Also, if I'm trying to do the four "Field notes" and I can't find the buttons to switch hills or I keep tapping the map and nothing checks off, I'd get frustrated and close it.

8. **One change that would make the goal clearer.**
Put a simple, plain-English checklist right next to the map that says what to click for each of the four goals (like "1. Pick the Kittens' Bowl hill, tap anywhere, and press Walk"), and hide or label all the textbook math words ("Hessian," "eigenvalue," "learning rate") so they don't show up until you click "I want the math."
