# trcl-toys · tools/train-denoise.py · trains the cleaner for Toy 5.8, "Clean Up the Picture",
# and exports the digit lessons for Toy 7.2, "Dream a Little Dream".
# v0.1 · 24DEC2026 · Flame Johnson
#
# Practical: run from the repo root (`python tools/train-denoise.py`). It
#   1. reuses tools/train-digits.py's loaders: UCI's "Optical Recognition of Handwritten Digits"
#      (Alpaydin & Kaynak 1998, doi:10.24432/C50P49, CC BY 4.0), checked by SHA-256, and its
#      original 32x32 bitmaps (3,823 training digits by 30 people; 1,797 test digits by 13 others);
#   2. shrinks every bitmap to 16x16 grey squares (each the share of ink in a 2x2 patch, so 0,
#      0.25, 0.5, 0.75 or 1). Four of these squares are one 4x4 block of the original, so
#      4 x (a 2x2 patch of squares) is exactly the UCI count Toy 1.9's reader reads;
#   3. trains a denoising autoencoder, 256 -> H (ReLU) -> 256 (sigmoid), in plain numpy, with one
#      set of links used both ways (tied weights: the decoder is the encoder's links read back), on
#      the training writers' digits smudged afresh every round three ways (specks, rub-outs and
#      stray strokes: the smudges the toy's buttons and pen make), asked to give back the clean
#      digit (cross-entropy, Adam). H is chosen on a validation slice of the training writers only.
#      (A note for the record: the first run on 24 Dec 2026, sigmoid hidden units and separate
#      decoder links, also printed its test-writer numbers; the switch to ReLU and tied links was
#      chosen afterwards on the validation slice and pictures of it, so the test writers were seen
#      once before this recipe was fixed.)
#   4. trains a plain autoencoder (same size, never shown a smudge) beside it, for comparison;
#   5. measures both on the 13 new writers' digits, smudged with a fixed seed, from the rounded
#      weights the browser runs: squares wrong (each picture rounded to ink or paper at one half),
#      and how often Toy 1.9's reader reads the digit right (clean, smudged, cleaned);
#   6. writes the weights, the facts the page states, example digits and an 80-digit test fixture into
#      site/src/toys/denoise/ and site/tests/fixtures/; and 16x16 black-and-white lessons (the
#      first 100 training digits of each kind) into site/src/toys/rbm/ for Toy 7.2.
#
# Philosophical: a cleaner only knows what clean looked like in its lessons. We test it on
# strangers' handwriting, smudged the way the toy smudges, and we say what it does to things that
# were never digits at all: it pulls them toward digits, because digits are all it knows.

from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("train_digits", ROOT / "tools" / "train-digits.py")
td = importlib.util.module_from_spec(spec)
spec.loader.exec_module(td)

OUT = ROOT / "site" / "src" / "toys" / "denoise"
RBM_OUT = ROOT / "site" / "src" / "toys" / "rbm"
FIXTURES = ROOT / "site" / "tests" / "fixtures"
SEED = 24122026
DECIMALS = 3
EPOCHS = 120
BATCH = 64
LR = 2e-3
HIDDEN_CHOICES = [32, 64, 128]


def to16(bitmaps: np.ndarray) -> np.ndarray:
    """32x32 0/1 bitmaps -> 16x16 grey: the share of ink in each 2x2 patch."""
    return bitmaps.reshape(-1, 16, 2, 16, 2).mean(axis=(2, 4)).reshape(-1, 256)


def counts_of(x16: np.ndarray) -> np.ndarray:
    """16x16 grey (0..1) -> the 64 UCI counts (0..16) Toy 1.9's reader reads."""
    return 4 * x16.reshape(-1, 8, 2, 8, 2).sum(axis=(2, 4)).reshape(-1, 64)


# ---------- smudges: the same three kinds the toy makes ----------
def line_mask(rng, n_strokes, radius):
    """Random straight strokes of a round brush on a 16x16 grid: a 0..1 coverage mask."""
    yy, xx = np.mgrid[0:16, 0:16] + 0.5
    m = np.zeros((16, 16))
    for _ in range(n_strokes):
        x0, y0, x1, y1 = rng.uniform(1, 15, 4)
        dx, dy = x1 - x0, y1 - y0
        L2 = dx * dx + dy * dy or 1e-9
        t = np.clip(((xx - x0) * dx + (yy - y0) * dy) / L2, 0, 1)
        d = np.hypot(xx - (x0 + t * dx), yy - (y0 + t * dy))
        m = np.maximum(m, np.clip(radius + 0.5 - d, 0, 1))
    return m.reshape(-1)


def smudge(x, rng, kind=None):
    """One smudged copy of a 16x16 digit. kind: 'specks', 'rubout', 'strokes' or None (a mix)."""
    x = x.copy()
    kinds = [kind] if kind else [k for k in ("specks", "rubout", "strokes") if rng.random() < 0.6] or ["specks"]
    for k in kinds:
        if k == "specks":      # salt and pepper: a share of squares set to paper or full ink
            frac = rng.uniform(0.08, 0.25) if kind is None else 0.15
            pick = rng.random(256) < frac
            x[pick] = (rng.random(pick.sum()) < 0.5).astype(float)
        elif k == "rubout":    # the eraser: one or two strokes rubbed out
            m = line_mask(rng, rng.integers(1, 3), rng.uniform(0.8, 1.6))
            x = x * (1 - m)
        elif k == "strokes":   # the pen: one or two stray strokes of ink
            m = line_mask(rng, rng.integers(1, 3), rng.uniform(0.5, 1.0))
            x = np.maximum(x, m)
    return x


# ---------- the network, in numpy: the same forward pass as site/src/toys/denoise/cleaner.js ----------
sig = lambda z: 1 / (1 + np.exp(-z))


def forward(P, X):
    h = np.maximum(0, X @ P["W"].T + P["b1"])      # squeeze: ReLU hidden units
    return h, sig(h @ P["W"] + P["b2"])             # rebuild: the same links, read back


def train(A, H, rng, noisy=True, epochs=EPOCHS):
    """Adam on cross-entropy between the clean digit and the network's output."""
    P = {"W": rng.normal(0, 0.1, (H, 256)), "b1": np.zeros(H), "b2": np.zeros(256)}
    M = {k: np.zeros_like(v) for k, v in P.items()}
    V = {k: np.zeros_like(v) for k, v in P.items()}
    t = 0
    for ep in range(epochs):
        order = rng.permutation(len(A))
        for s in range(0, len(A), BATCH):
            clean = A[order[s:s + BATCH]]
            X = np.array([smudge(c, rng) for c in clean]) if noisy else clean
            h, y = forward(P, X)
            # cross-entropy with a sigmoid output: the slope at the output is simply (y - clean)
            dy = (y - clean) / len(clean)
            dh = (dy @ P["W"].T) * (h > 0)
            # tied links get blame from both jobs: rebuilding (h^T dy) and squeezing (dh^T X)
            G = {"W": h.T @ dy + dh.T @ X, "b1": dh.sum(0), "b2": dy.sum(0)}
            t += 1
            for k in P:
                M[k] = 0.9 * M[k] + 0.1 * G[k]
                V[k] = 0.999 * V[k] + 0.001 * G[k] ** 2
                P[k] -= LR * (M[k] / (1 - 0.9 ** t)) / (np.sqrt(V[k] / (1 - 0.999 ** t)) + 1e-8)
    return P


def xent(P, X, C):
    _, y = forward(P, X)
    y = np.clip(y, 1e-7, 1 - 1e-7)
    return float(-(C * np.log(y) + (1 - C) * np.log(1 - y)).sum(1).mean())


def main() -> None:
    d = td.fetch()
    parts = [td.load_bitmaps(td.unz(d / f"optdigits-orig.{n}.Z")) for n in ["tra", "cv", "wdep"]]
    Btr = np.concatenate([b for b, _ in parts]); ytr = np.concatenate([y for _, y in parts])
    Bte, yte = td.load_bitmaps(td.unz(d / "optdigits-orig.windep.Z"))
    Xtr_counts, _ = td.load_uci(d / "optdigits.tra")
    Xte_counts, _ = td.load_uci(d / "optdigits.tes")
    A, T = to16(Btr), to16(Bte)
    if not (np.array_equal(np.round(counts_of(A)).astype(int), Xtr_counts) and np.array_equal(np.round(counts_of(T)).astype(int), Xte_counts)):
        raise SystemExit("WIRING FAILURE: 16x16 squares don't count back to UCI's 8x8 files")
    print(f"train {len(A)} (30 writers) · test {len(T)} (13 other writers) · 16x16 squares count back to UCI exactly")

    reader = json.loads((ROOT / "site" / "src" / "toys" / "digits" / "reader-weights.json").read_text())
    RL = [{"W": np.array(L["W"]), "b": np.array(L["b"])} for L in reader["layers"]]
    read = lambda X16: td.forward(RL, counts_of(X16) / 16)[1].argmax(1)

    # Choose H on a validation slice of the training writers (shared writers; for choosing only).
    rng = np.random.default_rng(SEED)
    order = rng.permutation(len(A))
    fit_i, val_i = order[: int(0.8 * len(A))], order[int(0.8 * len(A)):]
    vrng = np.random.default_rng(SEED + 1)
    Vn = np.array([smudge(c, vrng) for c in A[val_i]])
    tried = []
    for H in HIDDEN_CHOICES:
        P = train(A[fit_i], H, np.random.default_rng(SEED + H), epochs=EPOCHS // 2)
        loss = xent(P, Vn, A[val_i])
        tried.append((H, loss))
        print(f"  hidden {H}: validation cross-entropy {loss:.2f}")
    # The smallest H within 3% of the best: a smaller file for the browser, and tiles you can read.
    best = min(l for _, l in tried)
    H = min(h for h, l in tried if l <= best * 1.03)
    print(f"chosen hidden {H}")

    dae = train(A, H, np.random.default_rng(SEED + 10), noisy=True)
    plain = train(A, H, np.random.default_rng(SEED + 11), noisy=False)
    r = lambda P: {k: np.round(v, DECIMALS) for k, v in P.items()}
    dae, plain = r(dae), r(plain)

    # Held-out: the 13 new writers' digits, smudged with a fixed seed, every kind and a mix.
    trng = np.random.default_rng(SEED + 99)
    kinds = ["specks", "rubout", "strokes", None]
    results = {}
    noisy_sets = {}
    for k in kinds:
        N = np.array([smudge(c, trng, k) for c in T])
        noisy_sets[k or "mix"] = N
        _, yd = forward(dae, N)
        _, yp = forward(plain, N)
        # squares wrong: both pictures rounded to ink or paper at one half, then compared
        off = lambda Y: float(((Y >= 0.5) != (T >= 0.5)).sum(1).mean())
        results[k or "mix"] = {
            "offSmudged": round(off(N), 2), "offCleaned": round(off(yd), 2), "offPlain": round(off(yp), 2),
            "readClean": int((read(T) == yte).sum()), "readSmudged": int((read(N) == yte).sum()),
            "readCleaned": int((read(yd) == yte).sum()), "readPlain": int((read(yp) == yte).sum()),
            "digits": int(len(T)),
        }
        print(f"{k or 'mix'}: {results[k or 'mix']}")
    _, yclean = forward(dae, T)
    clean_off = float(((yclean >= 0.5) != (T >= 0.5)).sum(1).mean())
    train_off = float(((forward(dae, A)[1] >= 0.5) != (A >= 0.5)).sum(1).mean())
    print(f"cleaning an unsmudged test digit changes {clean_off:.2f} squares (training digits: {train_off:.2f})")

    facts = {
        "version": "0.1 · 24DEC2026",
        "model": {"inputs": 256, "hidden": H, "outputs": 256, "hiddenActivation": "relu", "outputActivation": "sigmoid", "tied": True, "epochs": EPOCHS, "batch": BATCH,
                  "learningRate": LR, "parameters": int(256 * H + H + 256), "decimals": DECIMALS, "seed": SEED,
                  "hiddenTried": [{"hidden": h, "validationLoss": round(l, 3)} for h, l in tried]},
        "train": {"digits": int(len(A)), "writers": 30},
        "test": {"digits": int(len(T)), "writers": 13, "cleanOff": round(clean_off, 2)},
        "smudges": results,
        "source": {"dataset": "UCI Optical Recognition of Handwritten Digits", "doi": "10.24432/C50P49", "license": "CC BY 4.0"},
    }
    OUT.mkdir(parents=True, exist_ok=True)
    tolist = lambda P: {k: v.tolist() for k, v in P.items()}
    (OUT / "cleaner-weights.json").write_text(json.dumps({
        "about": "Toy 5.8's cleaner, a denoising autoencoder: 256 -> %d (ReLU) -> 256 (sigmoid), one set of links W used both ways. Trained by "
                 "tools/train-denoise.py on UCI optdigits (the 3,823 training digits by 30 people, shrunk to 16x16 grey), "
                 "each smudged afresh every round and asked for the clean digit back." % H,
        "version": facts["version"], **tolist(dae)}, separators=(",", ":")) + "\n")
    (OUT / "plain-weights.json").write_text(json.dumps({
        "about": "The same network trained without smudges (a plain autoencoder), for comparison only.",
        "version": facts["version"], **tolist(plain)}, separators=(",", ":")) + "\n")
    (OUT / "cleaner-facts.json").write_text(json.dumps(facts, indent=1) + "\n")

    # Example digits from the 13 new writers: two of each kind, at random, as 256 grey levels
    # written 0-4 (quarters of ink), plus the exact smudge the test used on them.
    grey = lambda x: "".join(str(int(round(v * 4))) for v in x)
    erng = np.random.default_rng(SEED + 5)
    ex = []
    for k in range(10):
        for i in erng.choice(np.where(yte == k)[0], size=2, replace=False):
            ex.append({"i": int(i), "digit": int(k), "squares": grey(T[i])})
    (OUT / "examples.json").write_text(json.dumps({
        "about": "Real digits from the 13 writers the cleaner never saw (UCI optdigits-orig.windep), shrunk to 16x16. "
                 "squares: 256 characters, row by row, each the ink in quarters (0 paper .. 4 full ink).",
        "examples": ex}, separators=(",", ":")) + "\n")

    # The fixture: 80 held-out smudged digits with numpy's cleaned output, for tests/denoise.test.js.
    frng = np.random.default_rng(SEED + 7)
    pick = frng.choice(len(T), size=80, replace=False)
    N = noisy_sets["mix"]
    _, Y = forward(dae, N[pick])
    FIXTURES.mkdir(parents=True, exist_ok=True)
    (FIXTURES / "denoise-heldout.json").write_text(json.dumps({
        "about": "Held-out smudged digits (the 'mix' smudges) with numpy's cleaned output from the rounded weights.",
        "cases": [{"i": int(i), "label": int(yte[i]), "smudged": [round(float(v), 4) for v in N[i]],
                   "cleaned": [round(float(v), 5) for v in Y[j]]} for j, i in enumerate(pick)]},
        separators=(",", ":")) + "\n")

    # Toy 7.2's lessons: black-and-white 16x16 (ink where at least 2 of a patch's 4 pixels are ink),
    # the first 100 training digits of each kind, each packed as one 64-character hex string.
    B16 = (Btr.reshape(-1, 16, 2, 16, 2).sum(axis=(2, 4)) >= 2).astype(int)
    hexrow = lambda row: "%04x" % int("".join(map(str, row)), 2)  # 16 squares, 4 hex characters
    lessons = {str(k): ["".join(hexrow(r) for r in B16[i]) for i in np.where(ytr == k)[0][:100]] for k in range(10)}
    RBM_OUT.mkdir(parents=True, exist_ok=True)
    (RBM_OUT / "lessons.json").write_text(json.dumps({
        "about": "Toy 7.2's lessons: real handwritten digits by the 30 training writers of UCI optdigits "
                 "(doi:10.24432/C50P49, CC BY 4.0), the first 100 of each kind, shrunk to 16x16 black and white "
                 "(ink where at least 2 of the 4 original pixels are ink). Each is one 64-character hex string: 16 rows of 4 characters, top row first.",
        "lessons": lessons}, separators=(",", ":")) + "\n")
    print("wrote", OUT / "cleaner-weights.json", "plain-weights.json, cleaner-facts.json, examples.json, the fixture, and rbm/lessons.json")


if __name__ == "__main__":
    sys.exit(main())
