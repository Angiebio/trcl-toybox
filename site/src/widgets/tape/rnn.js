// rnn.js: one recurrent unit, reading a sequence one step at a
// time. The real code Toys 8.1 and 8.3 run. No libraries.
//
// The unit has one memory, h, a number between -1 and 1. At
// every step it uses the SAME three numbers:
//   w  memory pull: how hard the old memory pulls on the new one
//   u  ear pull:    how hard this step's sound pulls on it
//   b  mood:        a nudge it gives itself every step

const tanh = Math.tanh;

// tanh's slope: how much its answer moves per tiny nudge of its
// total. It's 1 at a total of 0 and flattens out on both sides.
export const slope = (z) => 1 - tanh(z) ** 2;

// Forward through time. Each step:
//   total  = w × (the memory so far) + u × (this sound) + b
//   memory = tanh(total)
// The new memory is all it carries to the next step.
export function run({ w, u, b = 0, h0 = 0 }, sounds) {
  const steps = [];
  let h = h0;
  for (const x of sounds) {
    const z = w * h + u * x + b;
    steps.push({ x, before: h, z, h: tanh(z) });
    h = tanh(z);
  }
  return steps;
}

// Backward through time: how far the LAST memory would move per
// tiny nudge at each step (a sensitivity, not a fault).
//   byMemory[t]  per nudge to the memory made at step t
//   bySound[t]   per nudge to the sound heard at step t
// Walking back from the end, each step multiplies by its own
// slope × w: the same w every time, so the factors compound.
export function back({ w, u }, steps) {
  const n = steps.length;
  const byMemory = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last memory moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    byMemory[t] = g;
    const s = slope(steps[t].z);
    bySound[t] = g * s * u;
    g = g * s * w; // hand it to the step before
  }
  return { byMemory, bySound };
}

// Learning the three numbers (backpropagation through time).
// The ouch for one sequence: (last memory - target)² / 2.
// Each step is a copy of the same unit, so each copy gets its
// own share of blame for w, u and b, and the shares ADD UP.
export function blame({ w, u, b = 0, h0 = 0 }, sounds, target) {
  const steps = run({ w, u, b, h0 }, sounds);
  const n = steps.length;
  const perCopy = new Array(n); // each copy's blame on w
  let gw = 0, gu = 0, gb = 0;
  let g = steps[n - 1].h - target; // d(ouch)/d(last memory)
  for (let t = n - 1; t >= 0; t--) {
    const dz = g * slope(steps[t].z); // d(ouch)/d(total)
    perCopy[t] = dz * steps[t].before;
    gw += perCopy[t];
    gu += dz * steps[t].x;
    gb += dz;
    g = dz * w;
  }
  const ouch = (steps[n - 1].h - target) ** 2 / 2;
  return { ouch, w: gw, u: gu, b: gb, perCopy, steps };
}
