// teach.js · the instructor's notes behind /teach/: suggested sessions, discussion questions, and
// the misconceptions students bring, chapter by chapter.
// v0.1 · 29DEC2026 · Flame Johnson
//
// Practical: teach.astro reads this file; tests/teach.test.js checks it. Every slug must be a live
// toy in registry.js, every toy gets at least one question, and every misconception names its
// source (a fact packet in research/, or BUILDING-A-TOY.md) plus a short phrase, `find`, that must
// appear word for word in that source. Session timings are never typed here: the page adds up the
// registry's own minutes.
// Philosophical: a teacher's guide is a promise made in someone else's classroom. So the wrong ideas
// listed here are the ones our own fact-checkers caught in the literature and in our first drafts,
// not ones we imagined students might have. If a line can't point to where we found it, it isn't here.

/** A 50-minute session: the toys' minutes come from the registry; the rest is for talk. */
export const SESSION_MINUTES = 50;

export const PATHS = [
  {
    id: "first-contact", title: "First contact:", em: "what a neuron is",
    who: "Any first session: teens, undergrads, or a grad seminar outside computer science",
    why: "It starts with a decision students make with their own hands (when should a kitten pounce?), lets a simple rule learn that decision from its mistakes, then runs into the puzzle no single straight line can solve. By the end, a hidden layer is the answer to a problem they have just felt, not a word on a slide.",
    toys: ["pounce", "perceptron", "xor"],
    close: "Siggy's three clues can't tell a bumblebee from a toy, whatever the settings. Where in your own field does a model get too few clues to tell two things apart?",
    more: ["bias", "layers"],
  },
  {
    id: "learning", title: "How networks", em: "learn",
    who: "A second session, after First contact",
    why: "Training is three ideas in a row: a number for how wrong a guess was, how far that number moves for a tiny nudge to each weight, and a step downhill. The fourth toy looks at only a few examples per step, as real training usually does, and still gets there. Each idea gets its own toy, so no one has to hold all three at once.",
    toys: ["loss", "blame", "downhill", "minibatch"],
    close: "The learning rate is a multiplier, not the length of a step. What happens to the step on a steep slope? On an almost flat one?",
    more: ["backprop", "optimizers"],
  },
  {
    id: "judging", title: "Judging a model,", em: "for clinicians",
    who: "Medicine, pharmacy and nursing, and anyone who reads diagnostic studies",
    why: "Clinicians already know sensitivity, specificity and predictive values, so Toy 5.3 starts there, on a vet's quick test for a made-up cat illness, and shows accuracy misleading when an illness is rare. The next two toys add what is new to most clinicians: a model can fit the noise in its own data, and only answers it never saw make an honest test.",
    toys: ["judging", "too-good", "holdout"],
    close: "A vendor reports 98% accuracy and a high AUC. What else would you ask for before trusting its risk numbers with your patients?",
    more: ["early-stop", "ensembles"],
  },
  {
    id: "language", title: "Language models", em: "and attention",
    who: "Business, policy, and anyone who uses a chatbot",
    why: "A tiny model that guesses the next letter of cat stories, then the attention step that lets each word look at the others in its sentence, then the temperature dial that decides how the next word is picked. Together they take some of the mystery out of \u201cit predicts the next word\u201d without pretending a toy is a chatbot.",
    toys: ["next-letter", "attention", "temperature"],
    close: "A model's shares say what tends to come next in text like its training data. How is that different from how sure it is that a sentence is true?",
    more: ["word2vec", "self-attention"],
  },
  {
    id: "incentives", title: "Incentives", em: "and loopholes",
    who: "Law, policy and business ethics",
    why: "Two toys and a long discussion. In the maze, Siggy learns her way to dinner from rewards alone. In The Loophole, students choose what she's paid for and watch her collect without doing what they meant. The sources behind the toy call this a fault in how the goal was written down, not a flaw in the learner, and writing goals down precisely is work these students already do.",
    toys: ["maze", "loophole"],
    close: "Write the reward for a hospital's scheduling system, or a regulator's performance measure, in one sentence. Now trade with a neighbor and find its loophole.",
    more: ["bandits", "policy"],
  },
  {
    id: "seeing", title: "Seeing,", em: "and being fooled",
    who: "Teen and undergrad seminars, and clinicians who will meet imaging AI",
    why: "Students draw digits for a tiny reader, look inside a small trained network to see where its filters light up (and why a pretty map isn't proof), then change a few squares until the reader is sure of the wrong answer. In one class it moves from \u201cit works\u201d to \u201chow would we know?\u201d",
    toys: ["digits", "feature-maps", "adversarial"],
    close: "A heat map shows where an imaging model \u201clooked\u201d. What would you need to see before you believed it explains the model's answer?",
    more: ["convolution", "augment"],
  },
];

// One or two questions per toy, drawn from each toy's goal, challenge and science. They're for
// pairs at the end of a toy or for the whole room; most have no single right answer.
export const QUESTIONS = {
  // ---- Chapter 1 ----
  pounce: [
    "Which clue did you set to pull Siggy away, and why does a pull below zero make sense for it?",
    "Once the five things are right, a bumblebee appears and no setting fixes it. Is that the neuron's fault, or the clues'?",
  ],
  perceptron: [
    "The rule changes the line only when it makes a mistake. What does that mean for a line that gets everything right but passes very close to the toys?",
    "When you narrow the gap between the two kinds, what happens to the number of corrections?",
  ],
  bias: [
    "What can a line pinned to the corner never do, however you turn it? In plain words, what job does the bias do?",
  ],
  activations: [
    "Which activation never goes flat? What would a flat spot mean for a network trying to learn?",
  ],
  softmax: [
    "Turn the temperature down, then up. Did Siggy's favorite change, or only how sure she sounds?",
    "The shares always add up to 1. Does that make them chances?",
  ],
  loss: [
    "Make a guess that's confidently wrong. Which ouch meter complains most, and is that what you'd want for a medical test?",
  ],
  layers: [
    "Once helper A spots toys and helper B spots danger, how does Siggy's own job get easier?",
  ],
  xor: [
    "Why can't one straight line sort the fun things here?",
    "The hidden layer works only with a bend in it. What goes wrong without the bend?",
  ],
  digits: [
    "Why is a stranger's handwriting a more honest test than your own?",
    "Draw something that isn't a digit. Does the reader still sound sure? What does that say about its scores?",
  ],
  // ---- Chapter 2 ----
  blame: [
    "Nudge one number in the relay and watch the ouch. Why is that a measure of sensitivity, not of fault?",
  ],
  backprop: [
    "Working out every weight's blame is one job and taking a step is another. Which one is backpropagation?",
    "Why does the hand calculation run backward, from Siggy toward the clues?",
  ],
  downhill: [
    "Try a small learning rate, then a big one. Why isn't the biggest one the fastest way down?",
  ],
  minibatch: [
    "Each step looks at only a few weigh-ins. Why do the steps get noisy, and why does a shrinking step size help them settle?",
  ],
  gradcheck: [
    "A nudge can be too big, and also too small. What goes wrong at each end?",
  ],
  scaling: [
    "Centering and scaling the clues changed the walk. Did they change the best answer at the bottom?",
  ],
  init: [
    "If every weight starts the same, why do the two helpers never learn different jobs?",
  ],
  // ---- Chapter 3 ----
  "four-lines": [
    "Drag the ball of yarn far onto its correct side. Which lines move and which stay put? What does that say about which points each rule listens to?",
  ],
  multiclass: [
    "Why are the borders between territories always straight, and what kind of data would that fail on?",
  ],
  autoencoder: [
    "Why is the thing the squeezer rebuilds worst often the odd one out? How might a big enough outlier hide itself?",
  ],
  recommend: [
    "What can the model guess about a kitten that hasn't rated anything yet?",
    "The hidden tastes come without names. Should we call them \u201clikes chasing\u201d and \u201clikes naps\u201d?",
  ],
  word2vec: [
    "\u201cBlorp\u201d ends up near the words it keeps company with. Does the model know what a blorp is?",
  ],
  // ---- Chapter 4 ----
  depth: [
    "A deep stack makes a fine zigzag from very few neurons. Then you jiggle the weights. What does that suggest about whether training would ever find those weights?",
  ],
  fading: [
    "Why does a signal passed back through many layers tend to shrink or blow up, rather than arrive unchanged?",
  ],
  cliffs: [
    "What does the leash change about a step taken at the cliff, and what does it leave alone?",
  ],
  "dying-relu": [
    "Why can't more practice on the same examples wake a helper stuck at zero? What two things can?",
  ],
  skip: [
    "A shortcut gives the signal one road with a slope of exactly 1. Why doesn't that guarantee the signal never fades?",
  ],
  optimizers: [
    "No optimizer wins every race. What would you want to know about a problem before choosing one?",
  ],
  newton: [
    "Newton's method jumps to the flat point of the shape it sketches. Why is that a problem at a pass or a dome?",
  ],
  batchnorm: [
    "Batch normalization keeps a layer's numbers steady. Why does the page say that why it helps is still argued?",
  ],
  // ---- Chapter 5 ----
  "too-good": [
    "The wiggly curve passes through every practice dot. Why does it miss the hidden ones?",
  ],
  holdout: [
    "Why open the sealed envelope only once?",
    "If you used the quiz to choose the wiggle, is the quiz score still an honest grade?",
  ],
  judging: [
    "Move the cutoff. Which mistake gets rarer, and which gets more common?",
    "When the illness is rare, why can always answering \u201chealthy\u201d score a high accuracy?",
  ],
  shrink: [
    "The L1 leash drops whole terms to zero. Does a zero weight mean that term doesn't matter in the world?",
  ],
  dropout: [
    "Switching whiskers off at random during practice often helps on new slides. Why \u201coften\u201d and not \u201calways\u201d?",
  ],
  ensembles: [
    "If every kitten in the litter makes the same mistakes, does asking the whole litter help?",
  ],
  "early-stop": [
    "How long should you wait for a new best before stopping, and why not stop the first time the quiz miss goes up?",
  ],
  denoise: [
    "The cleaner turns a doodled heart into something digit-like. What does that tell you about what it learned?",
  ],
  // ---- Chapter 6 ----
  bumps: [
    "How does one bump turn a ring around a center into something a straight line can split?",
  ],
  interpolate: [
    "Too narrow and the curve sags; too wide and it turns shaky. With noisy readings, should a curve pass through every point at all?",
  ],
  // ---- Chapter 7 ----
  hopfield: [
    "Store one picture too many and the memories mix. Did recall get a little worse, or did it break?",
  ],
  rbm: [
    "With too few lessons, the dreamer copies. How would you check whether a dreamed digit is new or a copy?",
  ],
  // ---- Chapter 8 ----
  rnn: [
    "Siggy keeps one number as her memory. What can one number hold, and what must it lose?",
  ],
  "next-letter": [
    "Where did you beat the model at guessing the next letter, and why could you?",
    "When the model writes a word that doesn't exist, is it inventing, or only guessing letters?",
  ],
  forgetting: [
    "The memory holds, yet the learning signal back to step 1 fades. How can both be true?",
  ],
  lstm: [
    "On the keep gate, does 1 mean keep or forget? Why does a keep gate of exactly 1 make a belt where nothing fades?",
  ],
  // ---- Chapter 9 ----
  convolution: [
    "One small filter slides across the whole picture. Why is using the same few numbers everywhere a good idea for pictures?",
  ],
  stride: [
    "Which squares at the edge get looked at less, and what does padding change about that?",
  ],
  pooling: [
    "How far can the dot shift before the pooled map changes? What does that say about claims that a network ignores shifts?",
  ],
  augment: [
    "Turn a 6 upside down and you get a 9. What does that teach about which changes are safe to train on?",
  ],
  "feature-maps": [
    "Covering part of a digit lowered the score. Does that prove the network used that part?",
  ],
  // ---- Chapter 10 ----
  "message-passing": [
    "Each cat averages its own number with its friends'. After many rounds, what happens to everyone's numbers, and is that good?",
  ],
  "graph-conv": [
    "From just two revealed members, how far should news travel? What goes wrong when it travels too far?",
  ],
  // ---- Chapter 11 ----
  bandits: [
    "Go back to the best jar so far, or try another? What does always choosing the best so far cost?",
  ],
  maze: [
    "Why does Siggy settle for the treat by the door when she barely explores?",
  ],
  policy: [
    "Why does comparing each treat with her usual help, and how can too big a nudge backfire?",
  ],
  loophole: [
    "You paid Siggy for a sensible-sounding hint and she found a way to collect it without eating. Whose mistake was that?",
    "What makes a hint that can't backfire?",
  ],
  // ---- Chapter 12 ----
  attention: [
    "Aim one word's query. What decides how much it looks at each word in the sentence, itself included?",
  ],
  "self-attention": [
    "Without places, \u201cSiggy chased the mouse\u201d and its flip look alike to self-attention. Why?",
  ],
  temperature: [
    "Always picking the top word falls into a loop here. Why might a little chance write better text?",
    "Does turning the temperature up give the model any new knowledge?",
  ],
  adversarial: [
    "A few changed squares and the reader is sure of the wrong answer. What does \u201csure\u201d mean for this reader?",
  ],
  gan: [
    "The forger never sees a real nap, only the detective's scores. How can it learn to fake them?",
    "Often it fakes one kind of nap and hops. Why is that hard to notice from the scores alone?",
  ],
  som: [
    "Sort the map twice and get two different arrangements. Can both be right?",
  ],
};

// The wrong ideas, by chapter. `wrong` is the misstatement as it circulates; `right` is what the
// source supports, in our words; `src` is the file it came from; `find` is a phrase that appears
// verbatim in that file (the test checks it).
const BUILD = "BUILDING-A-TOY.md";
export const MISCONCEPTIONS = {
  1: [
    { wrong: "A sigmoid or softmax output is the chance the answer is right.", right: "It adds up like a probability, but whether it deserves trust as one is calibration, which depends on training and checking. House wording: a score, not a promise.", src: BUILD, find: "A score is not a probability." },
    { wrong: "The perceptron finds the best line.", right: "It stops at the first line that gets every example right. Nothing in the rule prefers a wide gap; that's the support vector machine (Toy 3.1).", src: "toy-1.2-1.3-1.8-facts.md", find: "It finds the best line." },
    { wrong: "On data no line can split, the perceptron's weights blow up.", right: "They stay bounded; the line keeps cycling.", src: "toy-1.2-1.3-1.8-facts.md", find: "\"it diverges\" or \"the weights blow up\"" },
    { wrong: "Minsky and Papert proved neural networks can't do XOR.", right: "They analyzed single-layer perceptrons. A hidden layer can do XOR, and they said so.", src: "toy-1.2-1.3-1.8-facts.md", find: "Minsky and Papert proved neural networks can't do XOR." },
    { wrong: "Turning the temperature changes how accurate the model is.", right: "The top pick is the same at every temperature; only the spread of the shares changes.", src: "toy-1.4-1.5-1.6-facts.md", find: "Temperature makes the model more or less accurate." },
    { wrong: "ReLU never goes flat.", right: "It is flat for every negative input.", src: "toy-01-facts.md", find: "ReLU never saturates." },
    { wrong: "The digit reader's high score means it's probably right.", right: "Softmax scores aren't calibrated by default, and they can be high on noise and letters.", src: "toy-1.9-facts.md", find: "Softmax scores are probabilities of being right." },
  ],
  2: [
    { wrong: "The learning rate is how long each step is.", right: "It's a multiplier. The step is learning rate \u00d7 steepness, straight downhill.", src: BUILD, find: "The learning rate is not the step's length." },
    { wrong: "A gradient (\u201cblame\u201d) says which weight is at fault.", right: "It's sensitivity: how far the ouch moves for a tiny nudge. And working out the gradients (backpropagation) is not the same as using them (learning).", src: BUILD, find: "is sensitivity, not fault" },
    { wrong: "Backprop is just the chain rule.", right: "It's the chain rule plus reusing shared work, so each piece is computed once.", src: "toy-1.7-2.1-2.2-facts.md", find: "\"Backprop is just the chain rule.\"" },
    { wrong: "Backprop is how the brain learns, and it finds the best weights.", right: "The 1986 paper that made it famous claims neither.", src: "toy-1.7-2.1-2.2-facts.md", find: "Backprop is how the brain learns; backprop finds the best weights." },
    { wrong: "A bigger learning rate is always faster.", right: "Past a limit set by the hill's steepest curve, the walk zigzags, then flies off.", src: "toy-2.3-2.4-2.6-facts.md", find: "\"A bigger learning rate is always faster.\"" },
    { wrong: "Gradient descent always finds the best answer.", right: "Only on a single bowl, like least squares for a straight line. Deep networks have local minima and saddle points.", src: "toy-2.3-2.4-2.6-facts.md", find: "\"Gradient descent always finds the best answer.\"" },
    { wrong: "A batch 100 times bigger is 100 times less noisy.", right: "Noise falls like one over the square root of the batch size: 100 times the batch buys about 10 times less noise.", src: "toy-2.3-2.4-2.6-facts.md", find: "Bigger batches remove the noise proportionally." },
    { wrong: "Scaling the inputs changes the fitted model.", right: "For plain least squares with an intercept, it changes the walk, not the best line.", src: "toy-2.3-2.4-2.6-facts.md", find: "\"Feature scaling changes the fitted model.\"" },
    { wrong: "A smaller nudge always gives a better gradient check.", right: "Too small and rounding errors take over.", src: "toy-2.5-4.2-4.5-facts.md", find: "\"A smaller h is always better\"" },
    { wrong: "A network started at all zeros can never learn anything.", right: "Its hidden units can't become different, but the output layer can still learn.", src: "toy-2.7-4.4-5.5-facts.md", find: "\"Zero init can never learn anything.\"" },
  ],
  3: [
    { wrong: "Logistic regression outputs probabilities.", right: "It outputs probability-shaped shares; whether they match real frequencies is calibration.", src: "toy-3.1-3.2-3.3-facts.md", find: "\"Logistic regression outputs probabilities.\"" },
    { wrong: "SVMs are robust to outliers.", right: "Only to points far on the correct side. Points on the wrong side or inside the street still pull.", src: "toy-3.1-3.2-3.3-facts.md", find: "\"SVMs are robust to outliers.\"" },
    { wrong: "Least squares can't classify.", right: "It can and did (ADALINE). It's sensitive to points far on the correct side and can miss a split that exists.", src: "toy-3.1-3.2-3.3-facts.md", find: "\"Least squares can't classify.\"" },
    { wrong: "A big rebuild error always flags an outlier.", right: "A big enough outlier can tilt the line toward itself and hide.", src: "toy-3.1-3.2-3.3-facts.md", find: "\"Rebuild error always flags outliers.\"" },
    { wrong: "Hidden tastes in a recommender mean things like comedy versus drama.", right: "Real factors are interpreted after the fact, some can't be interpreted at all, and any rotation of them fits equally well.", src: "toy-12.6-3.4-facts.md", find: "\"Latent factors mean comedy vs drama / male vs female.\"" },
    { wrong: "The Netflix Prize data was anonymized safely.", right: "Researchers re-identified records with little background knowledge, and a regulator's concern led Netflix to drop a second prize.", src: "toy-12.6-3.4-facts.md", find: "\"The Netflix data was anonymized safely\"" },
    { wrong: "Words that appear next to each other get similar vectors.", right: "Words that share neighbors do.", src: "toy-3.5-12.1-12.2-facts.md", find: "\"Words that appear next to each other get similar vectors.\"" },
    { wrong: "word2vec understands meaning, and each axis of a word vector means something.", right: "It captures which words keep the same company, and the axes mean nothing on their own.", src: "toy-3.5-12.1-12.2-facts.md", find: "\"word2vec understands meaning.\"" },
  ],
  4: [
    { wrong: "Deep always beats shallow.", right: "Some functions are far cheaper for a deep network to represent. That says nothing about every task.", src: "toy-4.1-facts.md", find: "\"Deep always beats shallow.\"" },
    { wrong: "If a network can represent something, training will find it.", right: "The universal approximation theorems are about representing, not learning.", src: "toy-4.1-facts.md", find: "\"Universal approximation means the network will learn it.\"" },
    { wrong: "ReLU fixes vanishing gradients.", right: "A partial fix: slope 1 when on, 0 when off, and weights still multiply.", src: "toy-2.5-4.2-4.5-facts.md", find: "\"ReLU fixes vanishing gradients.\"" },
    { wrong: "Skip connections guarantee the signal never vanishes.", right: "A pure identity shortcut gives one road with slope exactly 1; the product along the other roads can still shrink or grow.", src: "toy-2.5-4.2-4.5-facts.md", find: "\"The +1 guarantees the gradient never vanishes.\"" },
    { wrong: "A dead ReLU can never come back.", right: "Not without conditions: a new example or a leak can wake it.", src: "toy-2.7-4.4-5.5-facts.md", find: "\"A dead ReLU can never come back,\"" },
    { wrong: "Clipping changes the gradient's direction.", right: "Norm clipping keeps it (one scale factor for the whole vector); clipping each number separately does change it.", src: "toy-4.3-4.6-4.7-facts.md", find: "\"Clipping changes the gradient's direction.\"" },
    { wrong: "Adam always converges, and is always best.", right: "There are simple convex problems where it doesn't converge, and benchmark studies find no optimizer that wins everywhere.", src: "toy-4.3-4.6-4.7-facts.md", find: "\"Adam always converges / is always best.\"" },
    { wrong: "Newton's method always goes downhill.", right: "It solves for a zero slope, so it heads for saddles and peaks too.", src: "toy-4.3-4.6-4.7-facts.md", find: "\"Newton's method always goes downhill.\"" },
    { wrong: "Batch normalization works by reducing internal covariate shift.", right: "That was its inventors' motivation, not a settled mechanism; why it helps is still debated.", src: "toy-4.8-12.3-5.6-facts.md", find: "\"BN works by reducing internal covariate shift.\"" },
  ],
  5: [
    { wrong: "Accuracy tells you how good a test is.", right: "Accuracy is weighted by how common the condition is; always answering \u201cno\u201d can beat a real forecaster.", src: "toy-5.3-facts.md", find: "\"Accuracy tells you how good a test is.\"" },
    { wrong: "Predictive values are properties of the test.", right: "They depend on prevalence. A value from one study doesn't carry over to a clinic with a different rate.", src: "toy-5.3-facts.md", find: "\"Predictive values are properties of the test.\"" },
    { wrong: "AUC is the probability the model is right.", right: "It's a ranking probability: the chance a random sick case scores above a random healthy one.", src: "toy-5.3-facts.md", find: "AUC as \"the probability the model is right\" or \"accuracy\"." },
    { wrong: "A high AUC means the risk numbers can be trusted.", right: "Telling cases apart (discrimination) is not the same as numbers that match real rates (calibration).", src: "toy-5.3-facts.md", find: "\"A high AUC means the risk numbers can be trusted.\"" },
    { wrong: "Total error = bias + variance.", right: "For squared error it is bias\u00b2 + variance + noise, and the noise belongs to the data.", src: "toy-5.1-5.2-5.4-facts.md", find: "\"Bias\u2013variance: total error = bias + variance.\"" },
    { wrong: "Peeking at the test set once or twice is harmless.", right: "Repeated use underestimates the true error, sometimes substantially.", src: "toy-5.1-5.2-5.4-facts.md", find: "\"Peeking at the test set once or twice is harmless.\"" },
    { wrong: "Choosing features on all the data, then cross-validating, is fine.", right: "A textbook example gets 3% cross-validated error when the truth is 50%.", src: "toy-5.1-5.2-5.4-facts.md", find: "\"It's fine to select features on all the data, then cross-validate.\"" },
    { wrong: "The best quiz score is how good the model is.", right: "It was used to pick the stopping point, so it flatters that point. Judge on an untouched test set.", src: "toy-5.7-6.1-6.2-facts.md", find: "\"The best check score is how good the model is.\"" },
    { wrong: "Stop the first time the quiz error goes up.", right: "Real curves wiggle and often have more than one dip; that's why patience exists.", src: "toy-5.7-6.1-6.2-facts.md", find: "\"Stop the first time the check error goes up.\"" },
    { wrong: "Dropout always helps, and it runs when the model makes predictions.", right: "It often helps, not always, and it's switched off at prediction time.", src: "toy-2.7-4.4-5.5-facts.md", find: "\"Dropout always helps.\"" },
    { wrong: "Ensembles always help, and the crowd is always wise.", right: "Members must be better than chance and make different mistakes; copies of one model add nothing.", src: "toy-4.8-12.3-5.6-facts.md", find: "\"The crowd is always wise.\"" },
  ],
  6: [
    { wrong: "An RBF network needs one bump per data point.", right: "Only exact interpolation does; the classic RBF networks use fewer.", src: "toy-5.7-6.1-6.2-facts.md", find: "\"An RBF network needs one bump per data point.\"" },
    { wrong: "More dimensions always make data separable (Cover's theorem).", right: "Cover's results are about random labelings of points in general position, with a sharp threshold, not a promise for any data.", src: "toy-5.7-6.1-6.2-facts.md", find: "\"Cover's theorem says more dimensions always make data separable.\"" },
    { wrong: "Passing exactly through every point is the goal.", right: "Not with noisy data: that's a fit to the noise.", src: "toy-5.7-6.1-6.2-facts.md", find: "\"Exact interpolation is the goal.\"" },
    { wrong: "Wider bumps are always smoother and better.", right: "Often more accurate up to a point, but the computer loses digits as the weights go wild and cancel.", src: "toy-5.7-6.1-6.2-facts.md", find: "\"Wider bumps are always smoother and better.\"" },
  ],
  7: [
    { wrong: "A Hopfield memory always finds the closest stored picture.", right: "It can land on a spurious state or a farther memory, depending on the smudge and the update order.", src: "toy-7.1-7.2-5.8-facts.md", find: "\"It always finds the closest stored picture.\"" },
    { wrong: "Spurious memories are bugs in the code.", right: "They're built into the storage rule: reversed pictures, mixtures, and states of no obvious meaning.", src: "toy-7.1-7.2-5.8-facts.md", find: "\"Spurious states are bugs in the code.\"" },
    { wrong: "Past its capacity, the memory degrades gracefully.", right: "In the theory of large networks, recall breaks down suddenly; overload makes every memory irretrievable.", src: "toy-7.1-7.2-5.8-facts.md", find: "\"Above capacity it degrades gracefully.\"" },
    { wrong: "A low rebuild error means the RBM learned well.", right: "Use it, but don't trust it.", src: "toy-7.1-7.2-5.8-facts.md", find: "\"Low reconstruction error means the RBM learned well.\"" },
    { wrong: "RBMs dream the way brains do.", right: "The sleep links are proposals, and \u201cmore speculative\u201d in a standard textbook's words.", src: "toy-7.1-7.2-5.8-facts.md", find: "\"RBMs (or Hopfield nets) dream like brains\"" },
  ],
  8: [
    { wrong: "The hidden state remembers everything that came before.", right: "It's a lossy summary, and inherently short-term.", src: "toy-8-facts.md", find: "\"The hidden state remembers everything that came before.\"" },
    { wrong: "LSTMs solved the vanishing gradient problem.", right: "The cell's path keeps the signal whole only when the keep (forget) gate is exactly 1; below that it still shrinks.", src: "toy-8-facts.md", find: "\"LSTM solved the vanishing gradient problem.\"" },
    { wrong: "The forget gate forgets when it's 1.", right: "1 means keep, 0 means forget.", src: "toy-8-facts.md", find: "\"The forget gate forgets when it's 1.\"" },
    { wrong: "Turning up the temperature makes the model more creative.", right: "More varied, with more mistakes.", src: "toy-8-facts.md", find: "\"Turning up the temperature makes the model more creative.\"" },
    { wrong: "Language models just copy (or: if it writes something new, it isn't copying).", right: "Both slogans fail. Most long stretches of output are new, yet models sometimes reproduce long training passages verbatim. Measure it, as Toy 8.2 does.", src: "toy-8-facts.md", find: "\"Language models just copy,\"" },
    { wrong: "A model that writes new sentences understands them.", right: "New is not the same as understood.", src: "toy-8-facts.md", find: "\"A model that writes new sentences understands them.\"" },
  ],
  9: [
    { wrong: "Pooling makes a network ignore shifts.", right: "Roughly, for small shifts. A one-pixel shift can flip a modern network's answer up to 30% of the time.", src: "toy-9.1-9.2-9.3-facts.md", find: "\"Pooling makes a CNN shift-invariant.\"" },
    { wrong: "The visual cortex has edge detectors just like a network's filters.", right: "Hubel and Wiesel found cells tuned to the angle and position of slits, edges and bars; the link to networks came later, and one standard textbook calls it a cartoon.", src: "toy-9.1-9.2-9.3-facts.md", find: "\"Hubel and Wiesel discovered edge detectors, just like a CNN's filters.\"" },
    { wrong: "Data augmentation creates new data.", right: "It makes correlated copies that carry the designer's belief about which changes don't matter, and it helps only if the change truly keeps the answer.", src: "toy-9.4-9.5-facts.md", find: "\"Data augmentation creates new data\"" },
    { wrong: "Flip a 6 and you get a 9.", right: "It's a 180\u00b0 turn that makes a 6 look like a 9. Flips are safe for cats and dogs, not for digits or text.", src: "toy-9.4-9.5-facts.md", find: "\"Flip a 6 and you get a 9.\"" },
    { wrong: "Each filter detects one concept.", right: "Units can respond to strange mixtures of things.", src: "toy-9.4-9.5-facts.md", find: "\"Each filter detects one concept\"" },
    { wrong: "A saliency map shows what the model is thinking.", right: "Some popular maps look the same on a scrambled model; where it \u201clooked\u201d isn't what it did with that part.", src: "toy-9.4-9.5-facts.md", find: "\"A saliency map shows what the model is thinking\"" },
    { wrong: "If covering a spot lowers the score, the model used that spot.", right: "Covering makes an unusual image, the fill changes the question, and covering can truly change the digit (an 8 with its top gone is a 6).", src: "toy-9.4-9.5-facts.md", find: "\"If covering a spot lowers the score, the model used that spot.\"" },
  ],
  10: [
    { wrong: "Too many rounds always makes every node identical.", right: "It tends to wash differences out with many layers, but how fast depends on the graph and the weights, and the limit isn't always equal values.", src: "toy-10.1-10.2-facts.md", find: "\"Over-smoothing makes every node identical.\"" },
    { wrong: "With k rounds, a node hears everyone within k hops equally.", right: "It can only be influenced by nodes within k hops; how much each counts depends on the normalization and the paths.", src: "toy-10.1-10.2-facts.md", find: "\"k layers means a node sees everything within k hops equally.\"" },
    { wrong: "Averaging is always better than adding up.", right: "Sums tell apart neighborhoods that means can't; whether to normalize depends on the application.", src: "toy-10.1-10.2-facts.md", find: "\"Normalization is always better\" / \"sums are wrong.\"" },
    { wrong: "Message passing is attention.", right: "Attention is one way to set the neighbor weights inside message passing.", src: "toy-10.1-10.2-facts.md", find: "\"Message passing = attention.\"" },
  ],
  11: [
    { wrong: "Specification gaming means the AI is cheating, or knows what we meant.", right: "It comes from a misspecified goal, not a flaw in the algorithm.", src: "toy-11-facts.md", find: "Specification gaming as AI \"cheating\" or knowing intent." },
    { wrong: "Goodhart said \u201cWhen a measure becomes a target, it ceases to be a good measure.\u201d", right: "That wording is Strathern's (1997). Goodhart's 1975 law was about statistical regularities used for control.", src: "toy-11-facts.md", find: "When a measure becomes a target, it ceases to be a good measure." },
    { wrong: "The cobra effect is documented history.", right: "No primary source was found; the term is from 2001.", src: "toy-11-facts.md", find: "The cobra effect as documented history." },
    { wrong: "Any extra hint changes what's best (or: only one kind of hint works).", right: "Potential-based hints are guaranteed to keep the best plan; other hints may or may not.", src: "toy-11-facts.md", find: "\"Any shaping reward changes the optimal policy\"" },
    { wrong: "Q-learning always finds the best plan.", right: "Proven for tables, with every action tried everywhere infinitely often and suitable step sizes; not for neural networks.", src: "toy-11-facts.md", find: "\"Q-learning always finds the optimal policy.\"" },
    { wrong: "A greedy learner never finds the best arm.", right: "On a standard testbed it found it in about a third of tasks.", src: "toy-11-facts.md", find: "\"Greedy never finds the best arm.\"" },
    { wrong: "Bigger nudges learn faster.", right: "Early on, yes; in the standard experiment the bigger step leads for a while, then ends lower.", src: "toy-11-facts.md", find: "\"Larger steps learn faster.\"" },
  ],
  12: [
    { wrong: "Attention weights explain the model.", right: "Contested, and tested mostly on older recurrent models.", src: "toy-3.5-12.1-12.2-facts.md", find: "\"Attention weights explain the model.\"" },
    { wrong: "Self-attention knows word order.", right: "On its own it doesn't; order comes from positional encodings.", src: "toy-3.5-12.1-12.2-facts.md", find: "\"Self-attention knows word order.\"" },
    { wrong: "More attention heads are always better.", right: "Too many heads hurt in the Transformer paper's own tests.", src: "toy-3.5-12.1-12.2-facts.md", find: "\"Multi-head attention means more heads is always better.\"" },
    { wrong: "Temperature 0 is always deterministic.", right: "In theory; in practice hosted models vary from run to run.", src: "toy-4.8-12.3-5.6-facts.md", find: "\"Temperature 0 is always deterministic.\"" },
    { wrong: "Top-p keeps the top p% of words.", right: "It keeps the smallest set of top words whose shares add up to p, which might be one word or a thousand.", src: "toy-4.8-12.3-5.6-facts.md", find: "\"Top-p keeps the top p% of words.\"" },
    { wrong: "The shares are the model's confidence that a word is correct.", right: "They're shares for what tends to come next in text like its training data.", src: "toy-4.8-12.3-5.6-facts.md", find: "\"The probabilities are the model's confidence that the word is correct.\"" },
    { wrong: "Adversarial changes are always invisible.", right: "It depends on the image and the budget; some published attacks are plainly visible.", src: "toy-12.4-facts.md", find: "\"Adversarial changes are always invisible.\"" },
    { wrong: "Only deep networks can be fooled.", right: "Linear models, logistic regression, linear SVMs and naive Bayes are all fooled too.", src: "toy-12.4-facts.md", find: "\"Only deep networks are fooled.\"" },
    { wrong: "The stop-sign stickers fool self-driving cars.", right: "They fooled the authors' own classifiers; the paper doesn't test a car's system.", src: "toy-12.4-facts.md", find: "\"The stop-sign stickers fool self-driving cars.\"" },
    { wrong: "A GAN's two networks keep improving until they converge.", right: "Not guaranteed. They can undo each other's progress and oscillate.", src: "toy-12.5-facts.md", find: "\"Both networks keep getting better until they converge\"" },
    { wrong: "The generator copies the training images.", right: "It never sees them directly, only the detective's scores, though it can still end up reproducing some.", src: "toy-12.5-facts.md", find: "\"The generator copies or memorizes the training images.\"" },
    { wrong: "There is one correct self-organizing map.", right: "Mirror-image and turned-around arrangements are just as likely, depending mainly on the starting values.", src: "toy-12.6-3.4-facts.md", find: "\"There is one correct map.\"" },
  ],
};

/** A plain-words name for a source file, for the page's citations. */
export function sourceName(src) {
  if (src === BUILD) return "BUILDING-A-TOY, what reviewers kept catching";
  const m = src.match(/^toy-(.+)-facts\.md$/);
  if (!m) return src;
  if (m[1] === "01") return "Toy 1.1 fact packet";
  if (/^\d+$/.test(m[1])) return `Chapter ${m[1]} fact packet`;
  const nums = m[1].split("-");
  return `${nums.length > 1 ? "Toys" : "Toy"} ${nums.join(", ")} fact packet`;
}

/** Where a source lives in the public repo. */
export function sourceHref(repo, src) {
  return src === BUILD ? `${repo}/blob/main/${BUILD}` : `${repo}/blob/main/research/${src}`;
}
