// lstm.js: one LSTM cell, reading a sequence one step at a
// time. The real code Toy 8.4 runs. No libraries.
//
// The cell keeps its memory on a belt, c (the cell state), and
// shows an answer, h. Three gates, each a number from 0 to 1:
//   keep  (forget gate, f): how much of the belt stays on
//   write (input gate, i):  how much of the new sound goes on
//   show  (output gate, o): how much of the belt she shows
// 1 means wide open, 0 means shut. A keep of 1 keeps it all.

const tanh = Math.tanh;
const slope = (z) => 1 - tanh(z) ** 2; // tanh's slope, at most 1

// gatesFor(sound) says how open each gate is for this sound.
// (In a real LSTM each gate is a little neuron that works that
// out from the sound and the last answer; the toy sets it.)
// u is how strongly a sound becomes something to write.
export function runCell(gatesFor, sounds, { u = 2 } = {}) {
  const steps = [];
  let c = 0; // the belt starts empty
  for (const x of sounds) {
    const { f, i, o } = gatesFor(x);
    const g = tanh(u * x);      // the new sound, ready to write
    const kept = f * c;         // what stays on the belt
    c = kept + i * g;           // keep some, add some
    const h = o * tanh(c);      // show some of the belt
    steps.push({ x, f, i, o, g, kept, c, h });
  }
  return steps;
}

// Backward along the belt. belt[t]: how much of a tiny nudge to
// the belt at step t is still on the belt at the end. Each step
// back multiplies by that step's keep, f, and nothing else: no
// slope, no squashing, so with keep at 1 nothing shrinks.
// bySound[t]: how far the LAST answer would move per tiny nudge
// to the sound at step t (its value, not its kind).
export function backCell(steps, { u = 2 } = {}) {
  const n = steps.length;
  const last = steps[n - 1];
  const out = last.o * slope(last.c); // last answer, per belt nudge
  const belt = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last belt moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    const s = steps[t];
    belt[t] = g;
    bySound[t] = out * g * s.i * u * (1 - s.g ** 2);
    g = g * s.f; // the belt hands it back, times keep
  }
  return { belt, bySound, out };
}
