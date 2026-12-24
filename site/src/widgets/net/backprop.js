// backprop.js: walk a network's mistake backward, layer by layer,
// and find how much each pull and mood is to blame for the ouch.
// This is the real code Toy 2.2 runs, shown as it is. No libraries.
import { forward } from "./forward.js";

// How steep each bend is: how much its answer a moves per nudge
// of its total z. For the S, that's a × (1 − a).
export const slopes = {
  sigmoid: (z, a) => a * (1 - a),
  none: () => 1,
};

// The ouch for one example: half the squared miss, as in the
// 1986 backprop paper. The half makes its slope the miss itself.
export const ouch = (out, want) =>
  out.reduce((s, o, k) => s + 0.5 * (o - want[k]) ** 2, 0);

// "Blame" is how much the ouch would move per tiny nudge of a
// number: its slope, or in the textbooks, a partial derivative.
export function backward(layers, inputs, want) {
  const run = forward(layers, inputs);
  const { totals, answers, out } = run;
  const blameTotal = [], blamePull = [], blameMood = [];

  // At the very end, the blame on each answer is its miss.
  let blameAnswer = out.map((o, k) => o - want[k]);

  for (let l = layers.length - 1; l >= 0; l--) {
    const { pull, bend } = layers[l];
    const a = answers[l + 1], z = totals[l], prev = answers[l];

    // 1. back through the bend: times its slope
    const dz = blameAnswer.map((g, j) => g * slopes[bend](z[j], a[j]));
    blameTotal[l] = dz;

    // 2. a pull's blame: the blame at its end times what came
    //    in at its start. A mood is a pull on an input of 1.
    blamePull[l] = dz.map((g) => prev.map((x) => g * x));
    blameMood[l] = dz.slice();

    // 3. pass the blame back along every pull to the layer
    //    before. Where an input feeds several neurons, the
    //    blame from every road adds up.
    blameAnswer = prev.map((_, i) =>
      dz.reduce((s, g, j) => s + g * pull[j][i], 0));
  }

  return {
    ...run,
    loss: ouch(out, want),
    blameTotal, blamePull, blameMood,
    blameInput: blameAnswer,
  };
}

// One step downhill: move every pull and mood a little against
// its blame. `rate` says how big a step (the learning rate).
export function step(layers, back, rate) {
  return layers.map((layer, l) => ({
    ...layer,
    pull: layer.pull.map((row, j) =>
      row.map((w, i) => w - rate * back.blamePull[l][j][i])),
    mood: layer.mood.map((b, j) => b - rate * back.blameMood[l][j]),
  }));
}

// Check one pull's blame the slow way (or a mood's, with i set
// to "mood"): nudge it a hair up, then a hair down, and divide
// how far the ouch moved by the distance between the two (a
// centered difference). If backprop is right, the two agree.
export function nudgeCheck(layers, inputs, want, l, j, i, h = 1e-5) {
  const tweak = (d) => layers.map((layer, k) => k !== l ? layer : {
    ...layer,
    pull: layer.pull.map((row, jj) =>
      row.map((w, ii) => (jj === j && ii === i ? w + d : w))),
    mood: layer.mood.map((b, jj) =>
      (jj === j && i === "mood" ? b + d : b)),
  });
  const up = ouch(forward(tweak(h), inputs).out, want);
  const down = ouch(forward(tweak(-h), inputs).out, want);
  return (up - down) / (2 * h);
}
