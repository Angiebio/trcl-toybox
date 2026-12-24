# toybox.therealcat.ai: the plan

*v0.4 · 24DEC2026 · Flame Johnson with Angie (and Ying). A living plan; we deepen it together as we go.*

> **Where it stands, 24 Dec 2026:** all 62 planned toys are live, one for every topic below, across
> the book's twelve chapters, built in four batches over two days. Each has tests for its claims, a
> play-through script, accessibility checks, GPT and Gemini technical reviews, and first-time-reader
> checks of its goal. Still hidden from search engines until Angie has played them. What comes next
> is hers to steer: deepening the toys she and her students use most, the 2027 videos, and the
> "What Did Siggy Learn?" series.

## Why

Neural-network textbooks (we're reading Aggarwal's *Neural Networks and Deep Learning*, 2nd ed.) are rigorous and dense. People drown in notation before they've felt anything move. **Toys flip the order: play first, math second.** A grandpa and his teen should have fun with them together. A nursing undergrad should finish one thinking "that wasn't as scary as CS made it seem". The science stays underneath for anyone who wants to click deeper.

**Who it's for**
- Angie's grad students outside CS: pharmacy and medicine, nursing, business, law, policy.
- TRCL's seminars for teens and undergrads.
- Curious grown-ups and families, self-guided.
- Angie's 2027 YouTube channel: live walk-throughs of the toys.

It's also the lab's open-science stance made concrete: the fundamentals, free, with every line of code visible, and nobody needs permission to understand how a neuron learns.

## The guide: Siggy

A curious little **black** lab kitten, an original character in the TRCL cast style and Rummage's style-cousin. **Her tail always curls into an S, like a sigmoid curve.** The first time students meet the sigmoid, they look back at her tail and get the joke.

She **learns alongside the reader**: she guesses, gets things wrong, overfits, gets dramatic about vanishing gradients and improves across the series. Because the guide is allowed to be confused, so is the learner. She's a cat with her own goals, as the lab's cats have always been.

Rummage cameos in **"history drawer"** sidebars, bringing the machine behind each idea (starting with the Mark I Perceptron, to be verified). That links toys to jawas.ai and the museum.

**She's a black cat** (Angie, 23 Dec: "I have a strong preference (and house full of lol) black cats"), with a warm tie to the flame in the TRCL logo and nothing spooky: no moon, no witchy props, no slit pupils. From Angie's own cats: the white chest locket (drawn as a little flame), warm yellow-green eyes, the tail, and the tongue "blep" while she concentrates.

**The glow is a teaching device.** When Siggy is thinking, her toe beans and whisker tips glow warm orange, and her tail tip glows like an ember. In the toys she lights up when the neuron fires, so the flame shows activation.

Round 2 looks (`design/art/raw/siggy-{d,e,f}-*`, web copies in `design/plan/`):
- **D:** pencil behind her ear, a tiny flame at the tail tip.
- **E:** pencil, glowing toe beans and whisker tips when she thinks, ember tail tip. *(Flame's pick.)*
- **F:** E's glow with round lab goggles instead of the pencil.

Round 1 (orange tabby, lilac in a lab coat, tuxedo) is retired.

**Picked (23 Dec):** E as canonical Siggy, with F's goggles ("those goggles are fire and our little glowing main choice needs them", Angie) and D's finer fur and muzzle (Ying's vote: "E as canonical Siggy, D's illustration detailing, F's goggles"). Goggles pushed up, pencil behind her ear. The canonical sheet is `design/art/chosen/siggy-final-g1-gemini-3-pro-image-162726-1.png`.

**Ying's character direction:** Siggy is a scientist often surprised by her own experiments. She predicts, writes it on her clipboard, gets it gloriously wrong, checks the controls, changes her mind, and loses her pencil behind her ear. Ying's glow table became toy 1's design: whiskers = each clue's contribution, aura = bias, chest flame = the sum, tail along its S = the activation, toe beans = the output; puzzled when wrong, a blep when right.

## Anatomy of a toy page

Every toy has the same shape, so learners learn the format once:

1. **Siggy's question:** the hook, in plain words.
2. **Guided tutorial:** Siggy walks through it step by step, one idea per step.
3. **Free play:** the toy itself, big and touchable.
4. **Try this:** three small challenges ("make it fail", "find the weight that flips it").
5. **What just happened:** the idea in plain language.
6. **The science below:** the math folded open, the textbook sections it goes with, the original papers and open courses to click out to. Every fact is checked against a primary source.
7. **Peek at the code:** the actual 20–40 lines running the toy. No ML libraries, so the code *is* the explanation.
8. **Rummage's history drawer:** the machine or paper behind the idea.
9. **Instructor view:** a toggle for big type, steps advanced by keyboard or clicker, no clutter. It doubles as the recording view for YouTube.

## The series

**Season 1, one neuron (book Ch. 1).** We start here.

| # | Toy | The idea |
|---|---|---|
| 1 | **To Pounce or Not to Pounce** | A neuron is a decision: whiskers are inputs, trust is weights, mood is bias, the threshold says pounce or don't. Swap the activation (step, sigmoid, tanh, ReLU) and meet Siggy's tail. When the neuron fires, her toe beans light up. |
| 2 | **Siggy's Perceptron** | Drop red and blue dots and watch the line learn, one mistake at a time. See why the bias lets the line leave the origin. |
| 3 | **The XOR Heartbreak** | One neuron can't do it. Add a hidden layer and watch the space fold until it can. The whole case for depth in one toy. |
| 4 | **Softmax & Loss Lab** | Drag a guess around and watch squared, hinge and cross-entropy loss each react differently. |

**Season 2, learning (Ch. 2).**
- **Pass the Blame:** backprop on a tiny graph, values forward and gradients back, step by step.
- **The Loss Hill:** gradient descent with a learning-rate slider. Too big and it bounces out, too small and it crawls.

**Season 3, training for real (Ch. 4–5).**
- **The Optimizer Race:** SGD, momentum, RMSProp and Adam on one tricky surface.
- **The Fading Signal:** stack layers and watch the gradient vanish, sigmoid vs ReLU.
- **Too Good to Be True:** overfitting with a polynomial-degree slider and a dropout switch.

**Later, ideas we love:**
- **Be the Neuron (class mode):** every student's phone is one neuron, and the room is the network.
- **What Did Siggy Learn?** (Ying, 23 Dec): a mechanistic-interpretability series where the learner tells apart what a network *contains* from what it *uses* to decide, so the lab's research questions show up at a gentler level of math.
- **Toys with stakes:** synthetic, clearly labelled clinical data, where moving the boundary shows what a false negative costs.
- **Further seasons:** convolutions, attention, and whatever the book and the students ask for next.

## How it's built

- **Site:** a static Astro site on Fly at **toybox.therealcat.ai** (like bedtime.therealcat.ai). DNS at GoDaddy is Angie's step, as before.
- **One folder per toy:** a manifest (title, season, level, minutes, prerequisites, textbook sections, references), tutorial steps as data, the toy module (plain JS with canvas/SVG) and its tests. Adding toy #12 doesn't touch toys 1–11.
- **Shared pieces:** Siggy's speech bubble, the step-through tutorial, the try-this card, the science-below panel, the code viewer and instructor mode.
- **Math is unit-tested.** A toy that teaches a wrong gradient is worse than no toy.
- **Progress** is saved on the device, with no accounts. **Logins, shared notes and class progress come later**, with the seam designed in from day one. With teens in the audience that's a privacy design question first (Angie's territory).
- **Works everywhere:** phone, iPad and laptop, thumb-sized controls, keyboard play, screen-reader text, reduced motion.
- **Look:** TRCL's illustrated notebook, the cast style, the lab palette.
- **A companion, not a copy:** our own words and figures, pointing to the textbook's sections and the original papers, never reproducing them.

## Phases

1. **Done (23 Dec):** Siggy picked (E + goggles).
2. **Now:** toy 1, *To Pounce or Not to Pounce*, is built end to end (all nine parts, tested, private preview artifact). Angie pokes it on her phone and we refine the format. Then she confirms the subdomain and the Fly app (`trcl-toybox`), and whether it opens to search engines.
3. **Season 1:** toys 2–4, a fact-check pass on every science section, then launch (Angie's DNS step).
4. **Seasons 2–3 and video:** one toy at a time, at our pace, each with a YouTube run-of-show.
