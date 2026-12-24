# trcl-toys · tools/train-feature-maps.py · trains the filter network Toy 9.5 opens up, "What the
# Filters Saw".
# v0.1 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
#
# Practical: run from the repo root (`python tools/train-feature-maps.py`). It
#   1. reuses tools/train-digits.py's loaders: UCI's "Optical Recognition of Handwritten Digits"
#      (Alpaydin & Kaynak 1998, doi:10.24432/C50P49, CC BY 4.0), checked by SHA-256, and its
#      original 32x32 bitmaps (3,823 training digits by 30 people; 1,797 test digits by 13 others);
#   2. makes each into 16x16 gray squares (the share of ink in each 2x2 patch, as in Toys 5.8 and
#      9.4), framed by 2 squares of paper: 20x20, the picture site/src/widgets/pixels/cnn.js takes;
#   3. trains that same network in plain numpy (FILTERS filters of 3x3, ReLU, 2x2 max pooling, a
#      fully connected reader, softmax; Adam with the step size shrinking from 0.01 to 0.0005, L2
#      0.0001, the recipe Toy 9.4's bench uses), choosing the number of steps on a validation
#      slice of the training writers (optdigits-orig.wdep, 943 digits) while training on the
#      other two files, then retraining on all 3,823 with the chosen setting;
#   4. scores it once on the 13 strangers' 1,797 digits, from the rounded weights the browser
#      runs;
#   5. writes the weights (and the untrained starting weights, for the page's comparison), the facts the page states, 30 strangers' digits for the picker (three of
#      each, chosen at random with a fixed seed among ones it reads right, plus the misreads it
#      shows), each filter's "favorite spots" in the training digits (the 8 places, in 8 different
#      digits, where its map is highest), and a test fixture of held-out digits with numpy's own
#      maps and shares, so tests/feature-maps.test.js can check the browser's forward pass gives
#      the same.
#
# Philosophical: a network you open up should be one you can trust a little first. So it's
# trained the honest way (choices on the training writers, one look at the strangers), and the
# page compares it with a network nobody trained, because pictures from inside a network are easy
# to read too much into.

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

OUT = ROOT / "site" / "src" / "toys" / "feature-maps"
FIXTURES = ROOT / "site" / "tests" / "fixtures"
SEED = 24122026
FILTERS = 6
BATCH = 32
STEP_CHOICES = [2000, 4000, 8000]
DECIMALS = 5
S = 20  # picture width, framed
M = S - 2  # map width (18)
P = M // 2  # pooled width (9)


def framed(bitmaps: np.ndarray) -> np.ndarray:
    """32x32 0/1 bitmaps -> 20x20: 16x16 gray squares (share of ink per 2x2 patch) in 2 squares of paper."""
    x16 = bitmaps.reshape(-1, 16, 2, 16, 2).mean(axis=(2, 4))
    out = np.zeros((len(bitmaps), S, S))
    out[:, 2:18, 2:18] = x16
    return out


# ---------- the network, in numpy, exactly as cnn.js computes it ----------
def windows(X):
    """N x 20 x 20 -> N x 18 x 18 x 9: each 3x3 window, read row by row (F[k, i*3+j] sits on (r+i, c+j))."""
    return np.stack([X[:, i:i + M, j:j + M] for i in range(3) for j in range(3)], -1)


def forward(net, X):
    C = windows(X)
    Z = C @ net["F"].T + net["fb"]                     # N, 18, 18, K
    A = np.maximum(Z, 0)
    Ar = A.reshape(len(X), P, 2, P, 2, FILTERS)
    pooled = Ar.max(axis=(2, 4)).transpose(0, 3, 1, 2)  # N, K, 9, 9 (cnn.js order: k, r, c)
    h = pooled.reshape(len(X), -1)
    s = h @ net["W"].T + net["b"]
    s = s - s.max(axis=1, keepdims=True)
    e = np.exp(s)
    return {"C": C, "Z": Z, "A": A, "Ar": Ar, "pooled": pooled, "h": h, "shares": e / e.sum(axis=1, keepdims=True)}


def grads(net, X, y):
    f = forward(net, X)
    N = len(X)
    dS = f["shares"].copy()
    dS[np.arange(N), y] -= 1
    dS /= N
    g = {"W": dS.T @ f["h"], "b": dS.sum(0)}
    dP = (dS @ net["W"]).reshape(N, FILTERS, P, P).transpose(0, 2, 3, 1)  # N, 9, 9, K
    Ar, pm = f["Ar"], f["pooled"].transpose(0, 2, 3, 1)
    # the winner of each window takes the blame (the first one in reading order, as in cnn.js)
    hit = Ar == pm[:, :, None, :, None, :]
    flat = hit.transpose(0, 1, 3, 5, 2, 4).reshape(N, P, P, FILTERS, 4)
    first = np.zeros_like(flat)
    idx = flat.argmax(-1)
    np.put_along_axis(first, idx[..., None], 1, axis=-1)
    first = first.reshape(N, P, P, FILTERS, 2, 2).transpose(0, 1, 4, 2, 5, 3)
    dA = (first * dP[:, :, None, :, None, :]).reshape(N, M, M, FILTERS)
    dZ = dA * (f["Z"] > 0)
    g["F"] = np.einsum("nijk,nijc->kc", dZ, f["C"])
    g["fb"] = dZ.sum(axis=(0, 1, 2))
    return g


def new_net(rng):
    flat = FILTERS * P * P
    return {"F": rng.normal(0, np.sqrt(2 / 9), (FILTERS, 9)), "fb": np.zeros(FILTERS),
            "W": rng.normal(0, np.sqrt(1 / flat), (10, flat)), "b": np.zeros(10)}


def train(X, y, steps, seed):
    rng = np.random.default_rng(seed)
    net = new_net(rng)
    m = {k: np.zeros_like(v) for k, v in net.items()}
    v = {k: np.zeros_like(x) for k, x in net.items()}
    for t in range(1, steps + 1):
        rate = 0.01 * 0.05 ** (t / steps)
        idx = rng.integers(0, len(X), BATCH)
        g = grads(net, X[idx], y[idx])
        for k in net:
            gk = g[k] + 1e-4 * net[k]
            m[k] = 0.9 * m[k] + 0.1 * gk
            v[k] = 0.999 * v[k] + 0.001 * gk * gk
            net[k] -= rate * (m[k] / (1 - 0.9 ** t)) / (np.sqrt(v[k] / (1 - 0.999 ** t)) + 1e-8)
    return net


def main() -> None:
    d = td.fetch()
    parts = {n: td.load_bitmaps(td.unz(d / f"optdigits-orig.{n}.Z")) for n in ["tra", "cv", "wdep", "windep"]}
    fit_x = framed(np.concatenate([parts["tra"][0], parts["cv"][0]]))
    fit_y = np.concatenate([parts["tra"][1], parts["cv"][1]])
    val_x, val_y = framed(parts["wdep"][0]), parts["wdep"][1]
    all_x, all_y = np.concatenate([fit_x, val_x]), np.concatenate([fit_y, val_y])
    test_x, test_y = framed(parts["windep"][0]), parts["windep"][1]
    print(f"train {len(all_y)} (30 writers; {len(fit_y)} to fit + {len(val_y)} to choose) · test {len(test_y)} (13 others)")

    # 1. choose the number of steps on the validation slice (training writers only)
    tried = []
    for steps in STEP_CHOICES:
        net = train(fit_x, fit_y, steps, SEED)
        acc = float((forward(net, val_x)["shares"].argmax(1) == val_y).mean())
        tried.append((steps, acc))
        print(f"  {steps} steps: validation {acc:.4f}")
    best = max(a for _, a in tried)
    steps = min(s for s, a in tried if a >= best - 0.003)  # the fewest steps within 0.3 points of the best
    print(f"chosen: {steps} steps")

    # 2. retrain on all 3,823, round, and score once on the strangers
    net = train(all_x, all_y, steps, SEED)
    net = {k: np.round(v, DECIMALS) for k, v in net.items()}
    ft = forward(net, test_x)
    pred = ft["shares"].argmax(1)
    right = int((pred == test_y).sum())
    train_right = int((forward(net, all_x)["shares"].argmax(1) == all_y).sum())
    print(f"strangers: {right}/{len(test_y)} = {right / len(test_y):.4f} · training digits {train_right}/{len(all_y)}")

    # a network nobody trained, for the page's comparison: the starting numbers alone
    blank = {k: np.round(v, DECIMALS) for k, v in new_net(np.random.default_rng(SEED)).items()}
    blank_right = int((forward(blank, test_x)["shares"].argmax(1) == test_y).sum())
    print(f"untrained network: {blank_right}/{len(test_y)}")

    conf = np.zeros((10, 10), dtype=int)
    for t, p in zip(test_y, pred):
        conf[t, p] += 1

    # 3. the strangers' digits for the picker: three of each it reads right, and some it doesn't
    enc = lambda img: "".join(str(int(round(v * 4))) for v in img[2:18, 2:18].reshape(-1))
    rng = np.random.default_rng(SEED)
    examples = []
    for k in range(10):
        ok = np.where((test_y == k) & (pred == k))[0]
        for i in np.sort(rng.choice(ok, 3, replace=False)):
            examples.append({"i": int(i), "digit": int(k), "s": enc(test_x[i])})
    wrong = np.where(pred != test_y)[0]
    misreads = [{"i": int(i), "digit": int(test_y[i]), "s": enc(test_x[i])} for i in np.sort(rng.choice(wrong, min(6, len(wrong)), replace=False))]

    # 4. each filter's favorite spots: where its map is highest across the training digits, one per digit picture
    fa = forward(net, all_x)
    favorites = []
    for k in range(FILTERS):
        A = fa["A"][..., k]  # N, 18, 18
        best_n = A.reshape(len(A), -1).max(1)
        order = np.argsort(-best_n)[:8]
        spots = []
        for n in order:
            r, c = np.unravel_index(A[n].argmax(), (M, M))
            spots.append({"n": int(n), "digit": int(all_y[n]), "r": int(r), "c": int(c), "value": round(float(A[n, r, c]), 4), "s": enc(all_x[n])})
        favorites.append(spots)

    # 5. write it all
    OUT.mkdir(parents=True, exist_ok=True)
    FIXTURES.mkdir(parents=True, exist_ok=True)
    weights = {"about": "Toy 9.5's filter network (site/src/widgets/pixels/cnn.js): 6 filters 3x3, ReLU, 2x2 max pooling, "
                        "a reader of 486 numbers per digit, softmax. Trained by tools/train-feature-maps.py on UCI optdigits "
                        "(3,823 digits by 30 writers), framed 20x20. F[k][i*3+j] is filter k's number at row i, column j.",
               "version": "0.1 · 24DEC2026", "size": S, "filters": FILTERS,
               "F": net["F"].tolist(), "fb": net["fb"].tolist(), "W": net["W"].tolist(), "b": net["b"].tolist()}
    (OUT / "net-weights.json").write_text(json.dumps(weights, separators=(",", ":")) + "\n")
    (OUT / "net-blank.json").write_text(json.dumps({
        "about": "The same network before its lessons: the random starting numbers train() began from (same seed), rounded. "
                 "Toy 9.5 compares its maps with the trained network's.",
        "version": "0.1 · 24DEC2026", "size": S, "filters": FILTERS,
        "F": blank["F"].tolist(), "fb": blank["fb"].tolist(), "W": blank["W"].tolist(), "b": blank["b"].tolist()}, separators=(",", ":")) + "\n")
    facts = {
        "version": "0.1 · 24DEC2026",
        "model": {"size": S, "filters": FILTERS, "map": M, "pool": P, "parameters": int(FILTERS * 9 + FILTERS + 10 * FILTERS * P * P + 10),
                  "steps": steps, "batch": BATCH, "decimals": DECIMALS, "seed": SEED, "tried": [{"steps": s, "validation": round(a, 4)} for s, a in tried]},
        "train": {"digits": int(len(all_y)), "writers": 30, "right": train_right},
        "test": {"digits": int(len(test_y)), "writers": 13, "right": right,
                 "perDigit": [{"digit": k, "n": int((test_y == k).sum()), "right": int(conf[k, k])} for k in range(10)]},
        "untrained": {"right": blank_right, "digits": int(len(test_y))},
        "confusion": conf.tolist(),
        "source": {"dataset": "UCI Optical Recognition of Handwritten Digits", "doi": "10.24432/C50P49", "license": "CC BY 4.0"},
    }
    (OUT / "net-facts.json").write_text(json.dumps(facts, indent=1) + "\n")
    (OUT / "examples.json").write_text(json.dumps({
        "about": "Strangers' digits (UCI optdigits-orig.windep, 13 writers the network never saw), 16x16, one character per square "
                 "(0-4 quarters of ink). examples: three of each digit it reads right, chosen at random (seeded). misreads: some it "
                 "gets wrong. favorites[k]: filter k's 8 highest map values in the training digits, one per picture (r, c: the map "
                 "square, whose 3x3 window starts at picture square r, c of the 20x20 card; s: that training digit).",
        "examples": examples, "misreads": misreads, "favorites": favorites}, separators=(",", ":")) + "\n")
    pick = np.sort(np.concatenate([wrong, rng.choice(np.where(pred == test_y)[0], 120 - len(wrong), replace=False)])) if len(wrong) < 120 else np.sort(wrong[:120])
    fixture = {"about": "Held-out digits with the numpy forward pass's answers from the rounded weights; tests/feature-maps.test.js "
                        "checks cnn.js gives the same. maps0: the first five digits' full maps (6 x 18 x 18, after ReLU).",
               "cases": [{"i": int(i), "s": enc(test_x[i]), "label": int(test_y[i]), "read": int(pred[i]),
                          "shares": [round(float(v), 7) for v in ft["shares"][i]]} for i in pick],
               "maps0": [np.round(ft["A"][i].transpose(2, 0, 1), 6).reshape(-1).tolist() for i in pick[:5]]}
    (FIXTURES / "feature-maps-heldout.json").write_text(json.dumps(fixture, separators=(",", ":")) + "\n")
    print(f"wrote net-weights.json, net-facts.json, examples.json and the fixture ({len(pick)} digits)")


if __name__ == "__main__":
    sys.exit(main())
