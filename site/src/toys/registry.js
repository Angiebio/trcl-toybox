// registry.js · every toy in the box, built or planned, chapter by chapter.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2: the whole map, following the chapters of Aggarwal's Neural Networks and Deep Learning
//   (2nd ed.), from Angie's photos of its contents: "illustrating different topics, sorta like the
//   book progresses in chapters". Each toy names its book sections and the widget that powers it.
// v0.1: three seasons of nine toys.
//
// Practical: the home page, each toy's chapter nav, prev/next, /llms.txt and the README table all
// read this list. A toy is live when `status` is "live" and its page exists at /<slug>/.
// Numbers are chapter.toy ("1.1"). `em` is the part of the title set in the light green voice.
// Philosophical: a table of contents written before the book. Planned toys are listed honestly as
// planned, so learners can see where the series is going and come back.

export const CHAPTERS = [
  { n: 1, title: "An Introduction to Neural Networks", plain: "One neuron, then a few" },
  { n: 2, title: "The Backpropagation Algorithm", plain: "How a network finds which way to change" },
  { n: 3, title: "Machine Learning with Shallow Neural Networks", plain: "Lines, classes, squeezes and words" },
  { n: 4, title: "Deep Learning: Principles and Training Algorithms", plain: "Why deep is hard, and the fixes" },
  { n: 5, title: "Teaching Deep Learners to Generalize", plain: "Learning the lesson, not the answers" },
  { n: 6, title: "Radial Basis Function Networks", plain: "Bumps that bend space" },
  { n: 7, title: "Restricted Boltzmann Machines", plain: "Networks that remember and dream" },
  { n: 8, title: "Recurrent Neural Networks", plain: "Networks with a memory" },
  { n: 9, title: "Convolutional Neural Networks", plain: "Networks that see" },
  { n: 10, title: "Graph Neural Networks", plain: "Networks of friends" },
  { n: 11, title: "Deep Reinforcement Learning", plain: "Learning from treats" },
  { n: 12, title: "Advanced Topics in Deep Learning", plain: "Attention, forgers and maps" },
];

// widget: which reusable engine powers the toy (see src/widgets/). minutes: a rough play time.
export const TOYS = [
  // ---- Chapter 1 ----
  { n: "1.1", chapter: 1, slug: "pounce", status: "live", widget: "neuron", minutes: 10, book: "§1.2–1.3",
    title: "To Pounce or Not to Pounce", em: "or Not to Pounce",
    blurb: "Teach Siggy when to pounce: set how hard each clue pulls her, watch her whiskers, tail and toe beans light up, and meet the sigmoid." },
  { n: "1.2", chapter: 1, slug: "perceptron", status: "live", widget: "plane", minutes: 12, book: "§1.2, 1.2.2",
    title: "Siggy's Perceptron", em: "Perceptron",
    blurb: "Drop toys and not-toys on a map and watch a line learn to split them, one mistake at a time." },
  { n: "1.3", chapter: 1, slug: "bias", status: "live", widget: "plane", minutes: 10, book: "§1.2.1",
    title: "Why Bias?", em: "Bias?",
    blurb: "A line pinned to the corner can't always do the job. Set it free, and see what a bias is for." },
  { n: "1.4", chapter: 1, slug: "activations", status: "live", widget: "curves", minutes: 8, book: "§1.3.1",
    title: "Pick Your Activation", em: "Activation",
    blurb: "Step, sigmoid, tanh, ReLU and friends, side by side: their shapes, their slopes, their flat spots." },
  { n: "1.5", chapter: 1, slug: "softmax", status: "live", widget: "bars", minutes: 8, book: "§1.3.2",
    title: "Sharing Out the Certainty", em: "the Certainty",
    blurb: "Four toys, one kitten: turn scores into shares with softmax, and turn the temperature up and down." },
  { n: "1.6", chapter: 1, slug: "loss", status: "live", widget: "curves", minutes: 8, book: "§1.3.3",
    title: "The Ouch Meter", em: "Ouch Meter",
    blurb: "How wrong was she? Squared, hinge and log loss each say 'ouch' differently." },
  { n: "1.7", chapter: 1, slug: "layers", status: "live", widget: "net", minutes: 12, book: "§1.4",
    title: "Layers of Whiskers", em: "of Whiskers",
    blurb: "Stack neurons into layers and watch clues flow forward through a small network." },
  { n: "1.8", chapter: 1, slug: "xor", status: "live", widget: "plane", minutes: 12, book: "§1.5",
    title: "The XOR Heartbreak", em: "Heartbreak",
    blurb: "The puzzle no single line can solve, and why a hidden layer with a bend in it can." },
  { n: "1.9", chapter: 1, slug: "digits", status: "live", widget: "pixels", minutes: 12, book: "§1.7.1",
    title: "Draw a Digit", em: "a Digit",
    blurb: "Draw a number and watch a tiny network read it: see the 64 numbers it looks at, and why strangers' handwriting is the honest test." },

  // ---- Chapter 2 ----
  { n: "2.1", chapter: 2, slug: "blame", status: "live", widget: "graph", minutes: 12, book: "§2.2–2.3",
    title: "Pass the Blame", em: "the Blame",
    blurb: "A relay of tiny calculations: nudge one, see how far the ouch moves, and meet the chain rule." },
  { n: "2.2", chapter: 2, slug: "backprop", status: "live", widget: "net", minutes: 15, book: "§2.4",
    title: "Backprop by Hand", em: "by Hand",
    blurb: "Work out, by hand, how much each weight would move the ouch, layer by layer back through a small network, then take a step." },
  { n: "2.3", chapter: 2, slug: "downhill", status: "live", widget: "landscape", minutes: 10, book: "§2.6",
    title: "Downhill in the Fog", em: "in the Fog",
    blurb: "Gradient descent: feel the slope under your paws and step downhill. How strongly should she follow it?" },
  { n: "2.4", chapter: 2, slug: "minibatch", status: "live", widget: "landscape", minutes: 10, book: "§2.6.1–2.6.2",
    title: "A Few at a Time", em: "at a Time",
    blurb: "Mini-batches and a shrinking step size: noisier steps that still find the bottom." },
  { n: "2.5", chapter: 2, slug: "gradcheck", status: "live", widget: "graph", minutes: 15, book: "§2.6.3",
    title: "Check Your Homework", em: "Your Homework",
    blurb: "Siggy worked out four slopes by hand. Check her homework with tiny nudges, and find out why a nudge can be too big or too small." },
  { n: "2.6", chapter: 2, slug: "scaling", status: "live", widget: "landscape", minutes: 10, book: "§2.7.2",
    title: "Squash the Valley", em: "the Valley",
    blurb: "Here, centering and scaling the clues turn a long thin valley into a round bowl, and the walk downhill gets easy." },
  { n: "2.7", chapter: 2, slug: "init", status: "live", widget: "net", minutes: 12, book: "§2.7.3",
    title: "Don't Start as Twins", em: "as Twins",
    blurb: "Start every weight the same and the hidden neurons never learn to differ." },

  // ---- Chapter 3 ----
  { n: "3.1", chapter: 3, slug: "four-lines", status: "live", widget: "plane", minutes: 12, book: "§3.2",
    title: "Four Ways to Draw a Line", em: "to Draw a Line",
    blurb: "Perceptron, least squares, SVM and logistic regression on the same dots, and an outlier that tests them." },
  { n: "3.2", chapter: 3, slug: "multiclass", status: "live", widget: "plane", minutes: 12, book: "§3.3",
    title: "More Than Two Kinds", em: "Two Kinds",
    blurb: "Chase it, nap on it or run away: a softmax classifier carves the map into territories with straight borders." },
  { n: "3.3", chapter: 3, slug: "autoencoder", status: "live", widget: "plane", minutes: 12, book: "§3.4",
    title: "Squeeze and Rebuild", em: "and Rebuild",
    blurb: "An autoencoder squeezes data through a narrow gap; what it can't rebuild is often the odd one out." },
  { n: "3.4", chapter: 3, slug: "recommend", status: "live", widget: "matrix", minutes: 12, book: "§3.5",
    title: "Recommend Me a Toy", em: "a Toy",
    blurb: "Which toy will this cat like? Fill in the blanks of a ratings grid from hidden tastes, check the guesses against sealed ratings, and meet a kitten it knows nothing about." },
  { n: "3.5", chapter: 3, slug: "word2vec", status: "live", widget: "words", minutes: 12, book: "§3.6",
    title: "Words Near Words", em: "Near Words",
    blurb: "Train word2vec on Siggy's tiny diary and watch words that keep the same company end up pointing the same way." },

  // ---- Chapter 4 ----
  { n: "4.1", chapter: 4, slug: "depth", status: "live", widget: "curves", minutes: 12, book: "§4.2",
    title: "Why Go Deep?", em: "Go Deep?",
    blurb: "Each layer of two neurons folds a line in half and doubles its zigzag; one wide layer pays a neuron for every straight piece. Then jiggle the weights and watch the pattern fall apart." },
  { n: "4.2", chapter: 4, slug: "fading", status: "live", widget: "graph", minutes: 12, book: "§4.3.2",
    title: "The Fading Signal", em: "Fading Signal",
    blurb: "Pass a learning signal back through many layers and watch it fade away, or explode." },
  { n: "4.3", chapter: 4, slug: "cliffs", status: "live", widget: "landscape", minutes: 10, book: "§4.3.3, 4.5.6",
    title: "Cliffs and Valleys", em: "and Valleys",
    blurb: "A sudden cliff flings the learner off the map; gradient clipping holds the leash." },
  { n: "4.4", chapter: 4, slug: "dying-relu", status: "live", widget: "curves", minutes: 10, book: "§4.4.1–4.4.2",
    title: "Dying ReLUs", em: "ReLUs",
    blurb: "A neuron stuck at zero for every example stops learning while nothing changes its inputs. A new example or a leak can wake it." },
  { n: "4.5", chapter: 4, slug: "skip", status: "live", widget: "graph", minutes: 12, book: "§4.4.3",
    title: "Skip the Queue", em: "the Queue",
    blurb: "Skip connections give the signal a shortcut through a deep network." },
  { n: "4.6", chapter: 4, slug: "optimizers", status: "live", widget: "landscape", minutes: 12, book: "§4.5",
    title: "The Optimizer Race", em: "Optimizer Race",
    blurb: "Plain descent, momentum, Nesterov, AdaGrad, RMSProp and Adam race down the same hill." },
  { n: "4.7", chapter: 4, slug: "newton", status: "live", widget: "landscape", minutes: 12, book: "§4.6",
    title: "Newton's Shortcut", em: "Shortcut",
    blurb: "Use the curve of the hill, not just its slope, and watch saddle points play tricks." },
  { n: "4.8", chapter: 4, slug: "batchnorm", status: "live", widget: "bars", minutes: 10, book: "§4.8",
    title: "Keep It Steady", em: "It Steady",
    blurb: "Batch normalization re-centers and re-scales each batch so a layer's numbers stay steady as training shifts them. Why that helps is still argued." },

  // ---- Chapter 5 ----
  { n: "5.1", chapter: 5, slug: "too-good", status: "live", widget: "fit", minutes: 12, book: "§5.1–5.2",
    title: "Too Good to Be True", em: "to Be True",
    blurb: "A wiggly curve that passes through every dot, and fails on the next one: overfitting, bias and variance." },
  { n: "5.2", chapter: 5, slug: "holdout", status: "live", widget: "fit", minutes: 12, book: "§5.3",
    title: "Hide Some Answers", em: "Some Answers",
    blurb: "Hold-out and cross-validation: test on what the model never saw." },
  { n: "5.3", chapter: 5, slug: "judging", status: "live", widget: "judge", minutes: 15, book: "§5.3",
    title: "Judging a Model", em: "a Model",
    blurb: "Accuracy can lie. Base rates, sensitivity, specificity, ROC curves and calibration, on a synthetic health check." },
  { n: "5.4", chapter: 5, slug: "shrink", status: "live", widget: "fit", minutes: 12, book: "§5.4",
    title: "Shrink the Weights", em: "the Weights",
    blurb: "L2 and L1 regularization: a gentle leash, and a leash that drops whole terms." },
  { n: "5.5", chapter: 5, slug: "dropout", status: "live", widget: "net", minutes: 12, book: "§5.5.4",
    title: "Practice with Missing Whiskers", em: "Missing Whiskers",
    blurb: "Dropout switches neurons off at random in practice, so none can lean on the others. It often helps on new examples, not always." },
  { n: "5.6", chapter: 5, slug: "ensembles", status: "live", widget: "plane", minutes: 12, book: "§5.5.1–5.5.3",
    title: "Ask the Whole Litter", em: "the Whole Litter",
    blurb: "Bagging: a litter of kittens, each taught from its own handful of notes, votes on new things. Usually better than one kitten, not always." },
  { n: "5.7", chapter: 5, slug: "early-stop", status: "live", widget: "fit", minutes: 12, book: "§5.6",
    title: "Know When to Stop", em: "When to Stop",
    blurb: "Watch the practice miss and the quiz miss part ways, keep the best curve so far, and decide how long to wait before you stop." },
  { n: "5.8", chapter: 5, slug: "denoise", status: "live", widget: "pixels", minutes: 12, book: "§5.10.2",
    title: "Clean Up the Picture", em: "the Picture",
    blurb: "A denoising autoencoder learns what clean handwriting looks like by fixing smudged digits. Even a doodled heart comes out digit-like." },

  // ---- Chapter 6 ----
  { n: "6.1", chapter: 6, slug: "bumps", status: "live", widget: "plane", minutes: 12, book: "§6.2–6.3",
    title: "Bumps That Bend Space", em: "Bend Space",
    blurb: "Radial basis functions: place a few bumps and a circle becomes something a line can split." },
  { n: "6.2", chapter: 6, slug: "interpolate", status: "live", widget: "fit", minutes: 12, book: "§6.3.4",
    title: "Connect the Bumps", em: "the Bumps",
    blurb: "Put a bump on every reading and connect the dots: too narrow and the curve sags between them, too wide and it turns shaky." },

  // ---- Chapter 7 ----
  { n: "7.1", chapter: 7, slug: "hopfield", status: "live", widget: "pixels", minutes: 12, book: "§7.2",
    title: "Siggy Remembers", em: "Remembers",
    blurb: "A Hopfield network stores Siggy's pictures and rebuilds one from a spoiled scrap, a square at a time. Store too many and it mixes them up." },
  { n: "7.2", chapter: 7, slug: "rbm", status: "live", widget: "pixels", minutes: 15, book: "§7.3–7.4",
    title: "Dream a Little Dream", em: "a Little Dream",
    blurb: "A restricted Boltzmann machine studies real handwriting, then dreams digits nobody wrote. With too few lessons, it copies." },

  // ---- Chapter 8 ----
  { n: "8.1", chapter: 8, slug: "rnn", status: "live", widget: "tape", minutes: 12, book: "§8.2, 8.2.2",
    title: "Remember the Last Squeak", em: "the Last Squeak",
    blurb: "A recurrent network reads one thing at a time and carries a memory forward." },
  { n: "8.2", chapter: 8, slug: "next-letter", status: "live", widget: "tape", minutes: 15, book: "§8.2.1",
    title: "Guess the Next Letter", em: "the Next Letter",
    blurb: "A tiny language model trained on Siggy's cat stories guesses the next letter. Play Shannon's guessing game against it, then catch it repeating itself and inventing words." },
  { n: "8.3", chapter: 8, slug: "forgetting", status: "live", widget: "tape", minutes: 12, book: "§8.3",
    title: "The Forgetting Problem", em: "Forgetting Problem",
    blurb: "One squeak, then a long quiet. Watch the learning signal back to step 1 fade or blow up, even while the memory holds." },
  { n: "8.4", chapter: 8, slug: "lstm", status: "live", widget: "tape", minutes: 15, book: "§8.5",
    title: "Gates for Remembering", em: "for Remembering",
    blurb: "An LSTM's keep, write and show gates (forget, input, output) as dials you can turn, and a belt where nothing fades." },

  // ---- Chapter 9 ----
  { n: "9.1", chapter: 9, slug: "convolution", status: "live", widget: "pixels", minutes: 12, book: "§9.1–9.2",
    title: "Sliding Filters", em: "Filters",
    blurb: "Slide a small filter across Siggy's portrait to find her up-and-down lines and her whiskers. The idea was inspired by cells in a cat's visual cortex that answer to lines at particular angles." },
  { n: "9.2", chapter: 9, slug: "stride", status: "live", widget: "pixels", minutes: 12, book: "§9.2.1–9.2.2",
    title: "Padding and Strides", em: "and Strides",
    blurb: "Predict how big a filter's map comes out: pad the edges with pretend paper, take bigger steps, and see which squares get looked at less." },
  { n: "9.3", chapter: 9, slug: "pooling", status: "live", widget: "pixels", minutes: 10, book: "§9.2.4",
    title: "Pool It Down", em: "It Down",
    blurb: "Shrink Siggy's portrait with max or average pooling, then slide a dot to find exactly how much shifting the smaller map forgives." },
  { n: "9.4", chapter: 9, slug: "augment", status: "live", widget: "pixels", minutes: 12, book: "§9.3.4",
    title: "Same Cat, New Angle", em: "New Angle",
    blurb: "Teach a small network on nudged, turned and flipped copies of its lessons. It learns to ignore the changes you show it, and learns wrong answers from changes that turn one digit into another." },
  { n: "9.5", chapter: 9, slug: "feature-maps", status: "live", widget: "pixels", minutes: 12, book: "§9.5.1",
    title: "What the Filters Saw", em: "the Filters Saw",
    blurb: "Look inside a small trained network: see where each filter lights up, cover parts of a digit to test its answer, and find out why a pretty map isn't proof." },

  // ---- Chapter 10 ----
  { n: "10.1", chapter: 10, slug: "message-passing", status: "live", widget: "graphnet", minutes: 15, book: "§10.3, 10.3.1",
    title: "Who Knows Whom", em: "Whom",
    blurb: "Each cat listens to its friends: message passing on a small graph, one round at a time." },
  { n: "10.2", chapter: 10, slug: "graph-conv", status: "live", widget: "graphnet", minutes: 15, book: "§10.3.2–10.3.3",
    title: "Neighborhood Watch", em: "Watch",
    blurb: "A real karate club split in two. From just two clues, guess which side each member took: how far can news travel, and how much should each friend count?" },

  // ---- Chapter 11 ----
  { n: "11.1", chapter: 11, slug: "bandits", status: "live", widget: "rl", minutes: 15, book: "§11.2",
    title: "Which Treat Jar?", em: "Treat Jar?",
    blurb: "Multi-armed bandits: keep going back to the jar that's been best so far, or try another? Greedy, curious and benefit-of-the-doubt kittens find out." },
  { n: "11.2", chapter: 11, slug: "maze", status: "live", widget: "rl", minutes: 15, book: "§11.3, 11.5",
    title: "Siggy's Maze", em: "Maze",
    blurb: "Q-learning: Siggy learns her way past the vacuum to the bowl, by trying. Settle for the treat by the door, or hold out for dinner?" },
  { n: "11.3", chapter: 11, slug: "policy", status: "live", widget: "rl", minutes: 15, book: "§11.6, 11.6.2",
    title: "Learn the Habit", em: "the Habit",
    blurb: "Policy gradients: Siggy keeps odds instead of guesses and nudges them after every dip. Why comparing with her usual matters, and why too big a nudge backfires." },
  { n: "11.4", chapter: 11, slug: "loophole", status: "live", widget: "rl", minutes: 12, book: "§11.9",
    title: "The Loophole", em: "Loophole",
    blurb: "Pay Siggy for the wrong thing and she finds a loophole you didn't mean, like pacing beside the bowl forever. Then write a hint that can't backfire." },

  // ---- Chapter 12 ----
  { n: "12.1", chapter: 12, slug: "attention", status: "live", widget: "attention", minutes: 10, book: "§12.2",
    title: "Where to Look", em: "to Look",
    blurb: "How much should a word look at each word in its sentence, itself included? Aim one word's query and find out." },
  { n: "12.2", chapter: 12, slug: "self-attention", status: "live", widget: "attention", minutes: 15, book: "§12.2.5",
    title: "Queries, Keys and Values", em: "Keys and Values",
    blurb: "Every word asks, offers and hands over by the same three recipes. Add places and a second head to tell \"Siggy chased the mouse\" from its flip." },
  { n: "12.3", chapter: 12, slug: "temperature", status: "live", widget: "bars", minutes: 10, book: "§12.2.6",
    title: "Next Word, Please", em: "Please",
    blurb: "How a language model picks its next word, and what the temperature dial really does." },
  { n: "12.4", chapter: 12, slug: "adversarial", status: "live", widget: "pixels", minutes: 12, book: "§12.4",
    title: "Fool the Reader", em: "the Reader",
    blurb: "A few careful square changes and the digit reader is sure of the wrong answer. Hunt for the fewest by hand, then let one calculation push every square at once." },
  { n: "12.5", chapter: 12, slug: "gan", status: "live", widget: "gan", minutes: 12, book: "§12.5",
    title: "Forger and Detective", em: "and Detective",
    blurb: "A generative adversarial network: a forger learns to fake Siggy's naps from a detective's scores alone. Sometimes it learns both kinds; often it fakes one kind and hops." },
  { n: "12.6", chapter: 12, slug: "som", status: "live", widget: "som", minutes: 12, book: "§12.6, 12.6.2",
    title: "A Map That Sorts Itself", em: "Sorts Itself",
    blurb: "A self-organizing map arranges colors so that similar ones end up neighbors. Rush it and it twists; sort it again and there's more than one right answer." },
];

export const chapterOf = (toy) => CHAPTERS.find((c) => c.n === toy.chapter);
export const liveToys = () => TOYS.filter((t) => t.status === "live");
/** The live toys before and after this one, in book order. */
export function neighbors(slug) {
  const live = liveToys();
  const i = live.findIndex((t) => t.slug === slug);
  return { prev: i > 0 ? live[i - 1] : null, next: i >= 0 && i < live.length - 1 ? live[i + 1] : null };
}
