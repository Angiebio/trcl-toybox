# trcl-toys · tools/train-digits.py · trains the digit reader for Toy 1.9, "Draw a Digit".
# v0.1 · 23DEC2026 · Flame Johnson
#
# Practical: run from the repo root (`python tools/train-digits.py`). It
#   1. fetches UCI's "Optical Recognition of Handwritten Digits" (Alpaydin & Kaynak 1998,
#      doi:10.24432/C50P49, CC BY 4.0) into tools/.cache/ and checks its SHA-256;
#   2. checks that scikit-learn's bundled load_digits is exactly UCI's test file (it is: the
#      same 1,797 rows), so anyone can rerun the held-out check offline;
#   3. trains a small network, 64 -> 32 (ReLU) -> 10 (softmax), on the 3,823 training digits
#      written by 30 people, choosing its one knob (the L2 penalty) on a validation slice of
#      the training set only;
#   4. tests it on the 1,797 digits written by 13 other people, and a straight-line
#      reader (softmax regression, no hidden layer) beside it for comparison. (A note for the
#      record: the first run on 23 Dec 2026 had a bug in the rule that picks the penalty, which
#      let the choice drift to 0.3, and scored 95.8% on the strangers. The rule was fixed to the
#      one written below, which picks 0.1 from the validation scores alone: 96.8%. So the test
#      set was looked at twice in development, once per version of the rule.)
#   5. writes the weights, rounded, plus the facts the page states, plus real 32x32 example
#      bitmaps from the 13 new writers, into site/src/toys/digits/, and a fixture of held-out
#      digits with Python's own answers into site/tests/fixtures/ so a test can check that the
#      browser's forward pass gives the same answers.
# Every accuracy is computed from the rounded weights the browser actually runs.
#
# Philosophical: the honest number is the one about strangers. A learner drawing on a phone is
# a new writer, so the score we print is the score on writers the reader never met, with every
# choice made from the training writers alone, and the one slip written down above.

from __future__ import annotations

import hashlib

import json
import sys
import urllib.request
import zipfile

from pathlib import Path

import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "tools" / ".cache" / "uci-optdigits"
OUT = ROOT / "site" / "src" / "toys" / "digits"
FIXTURES = ROOT / "site" / "tests" / "fixtures"
URL = "https://archive.ics.uci.edu/static/public/80/optical+recognition+of+handwritten+digits.zip"
SHA256 = "0d7b054fea010270e9b3f06411c654c5e59547732ad626381980baffe0a23fb0"  # as fetched 23 Dec 2026
SEED = 23122026
HIDDEN = 32
DECIMALS = 5  # weights are rounded to this many places for the site; accuracy is measured after


def fetch() -> Path:
    """Download the UCI archive once, check it, unpack it. Fail loudly if anything differs."""
    CACHE.mkdir(parents=True, exist_ok=True)
    (CACHE.parent / ".gitignore").write_text("*\n")  # the cache never goes into the repo
    z = CACHE / "optdigits.zip"
    if not z.exists():
        print(f"fetching {URL}")
        with urllib.request.urlopen(URL, timeout=60) as r:
            z.write_bytes(r.read())
    got = hashlib.sha256(z.read_bytes()).hexdigest()
    if got != SHA256:
        raise SystemExit(f"WIRING FAILURE: the UCI archive changed (sha256 {got}); check it by hand")
    with zipfile.ZipFile(z) as zf:
        for name in ["optdigits.tra", "optdigits.tes"] + [f"optdigits-orig.{n}.Z" for n in ["tra", "cv", "wdep", "windep"]]:
            (CACHE / name).write_bytes(zf.read(name))
    return CACHE


def unz(path: Path) -> str:
    """The original bitmaps are Unix-compress (.Z) files; gzip's reader understands them only
    through the command-line tool, so we decode LZW here in plain Python."""
    data = path.read_bytes()
    if data[:2] != b"\x1f\x9d":
        raise SystemExit(f"WIRING FAILURE: {path.name} is not a .Z file")
    maxbits = data[2] & 0x1F
    block = bool(data[2] & 0x80)
    # Practical: classic LZW with variable code width, as compress(1) writes it.
    # Philosophical: a 1994 file format, read without a 1994 tool. Old data stays useful only if
    # someone can still open it.
    out = bytearray()
    table = [bytes([i]) for i in range(256)]
    if block:
        table.append(b"")  # code 256 is CLEAR
    bits, n_bits, buf, prev = 0, 9, 0, None
    pos, end = 3, len(data)
    group_start = 3  # compress(1) reads codes in groups of n_bits bytes; a width change skips the rest
    while True:
        while bits < n_bits and pos < end:
            buf |= data[pos] << bits
            bits += 8
            pos += 1
        if bits < n_bits:
            break
        code = buf & ((1 << n_bits) - 1)
        buf >>= n_bits
        bits -= n_bits
        if block and code == 256:
            # CLEAR: reset the table and skip to the end of the current n_bits-byte group
            used = pos - group_start
            pad = (n_bits - used % n_bits) % n_bits
            pos += pad
            group_start = pos
            buf, bits = 0, 0
            table = [bytes([i]) for i in range(256)] + [b""]
            n_bits, prev = 9, None
            continue
        if code < len(table):
            entry = table[code]
            if prev is not None:
                table.append(prev + entry[:1])
        elif code == len(table) and prev is not None:
            entry = prev + prev[:1]
            table.append(entry)
        else:
            raise SystemExit("WIRING FAILURE: bad LZW code")
        out += entry
        prev = entry
        if len(table) >= (1 << n_bits) and n_bits < maxbits:
            used = pos - group_start
            pad = (n_bits - used % n_bits) % n_bits
            pos += pad
            group_start = pos
            buf, bits = 0, 0
            n_bits += 1
    return out.decode("ascii")


def load_uci(path: Path):
    a = np.loadtxt(path, delimiter=",", dtype=int)
    return a[:, :64], a[:, 64]


def load_bitmaps(text: str):
    """optdigits-orig: a header, then each digit as 32 rows of 0/1 and a line with its label."""
    lines = text.split("\n")
    i = 0
    while not (len(lines[i]) == 32 and set(lines[i]) <= set("01")):
        i += 1
    imgs, ys = [], []
    while i + 32 < len(lines) and len(lines[i]) == 32:
        imgs.append(np.array([[int(c) for c in lines[i + r]] for r in range(32)], dtype=np.uint8))
        ys.append(int(lines[i + 32].strip()))
        i += 33
    return np.array(imgs), np.array(ys)


def forward(layers, X):
    """The same forward pass as site/src/toys/digits/reader.js, in numpy."""
    h = np.maximum(0, X @ layers[0]["W"].T + layers[0]["b"])
    s = h @ layers[1]["W"].T + layers[1]["b"]
    s = s - s.max(axis=1, keepdims=True)
    e = np.exp(s)
    return h, e / e.sum(axis=1, keepdims=True)


def main() -> None:
    d = fetch()
    Xtr, ytr = load_uci(d / "optdigits.tra")
    Xte, yte = load_uci(d / "optdigits.tes")
    sk = load_digits()
    if not (np.array_equal(sk.data.astype(int), Xte) and np.array_equal(sk.target, yte)):
        raise SystemExit("WIRING FAILURE: scikit-learn's digits no longer match UCI's test file")
    bm, ybm = load_bitmaps(unz(d / "optdigits-orig.windep.Z"))
    counts = bm.reshape(-1, 8, 4, 8, 4).sum(axis=(2, 4)).reshape(-1, 64)
    if not (np.array_equal(counts, Xte) and np.array_equal(ybm, yte)):
        raise SystemExit("WIRING FAILURE: the 32x32 test bitmaps don't count down to the 8x8 test file")
    print(f"train {Xtr.shape[0]} (30 writers) · test {Xte.shape[0]} (13 other writers) · sklearn copy matches")

    # Inputs as the browser gives them: counts 0..16 scaled to 0..1.
    A, B = Xtr / 16.0, Xte / 16.0

    # Choose the L2 penalty on a validation slice of the TRAINING writers. (The UCI files don't
    # say which writer wrote which digit, so this slice shares writers with training; it's only
    # for choosing, never for the reported score.)
    a_fit, a_val, y_fit, y_val = train_test_split(A, ytr, test_size=0.2, random_state=SEED, stratify=ytr)
    recipe = lambda alpha: MLPClassifier(hidden_layer_sizes=(HIDDEN,), activation="relu", solver="adam",
                                         alpha=alpha, max_iter=2000, random_state=SEED, n_iter_no_change=30, tol=1e-5)
    tried = []
    for alpha in [1e-4, 1e-3, 1e-2, 3e-2, 1e-1, 3e-1, 1.0]:
        acc = recipe(alpha).fit(a_fit, y_fit).score(a_val, y_val)
        tried.append((alpha, acc))
        print(f"  alpha {alpha:g}: validation {acc:.4f}")
    # The largest penalty within 0.3 points of the best: smoother weights draw clearer pictures of
    # what each hidden neuron looks for, and cost almost nothing here.
    top_acc = max(a for _, a in tried)
    alpha = max(al for al, a in tried if a >= top_acc - 0.003)
    print(f"chosen alpha {alpha:g}")

    mlp = recipe(alpha).fit(A, ytr)

    # Same writers, or strangers? UCI's original split keeps a "writer-dependent" test slice (943
    # digits by the 30 training writers) apart from the writer-independent test (13 new people).
    # optdigits.tra is the first three original files joined; check that, then train the same
    # recipe on the first two and score it on both kinds of test. The dataset's own readme calls
    # the strangers' score "the actual quality measure".
    parts = [load_bitmaps(unz(d / f"optdigits-orig.{n}.Z")) for n in ["tra", "cv", "wdep"]]
    pc = [b.reshape(-1, 8, 4, 8, 4).sum(axis=(2, 4)).reshape(-1, 64) for b, _ in parts]
    if not (np.array_equal(np.concatenate(pc), Xtr) and np.array_equal(np.concatenate([y for _, y in parts]), ytr)):
        raise SystemExit("WIRING FAILURE: optdigits.tra is no longer tra + cv + wdep in order")
    n_first = len(pc[0]) + len(pc[1])
    probe = recipe(alpha).fit(A[:n_first], ytr[:n_first])
    same = {"trainedOn": int(n_first), "sameWriters": {"digits": int(len(pc[2])), "right": int((probe.predict(A[n_first:]) == ytr[n_first:]).sum())},
            "newWriters": {"digits": int(len(yte)), "right": int((probe.predict(B) == yte).sum())}}
    print(f"same-writer check: {same}")

    # The straight-line reader for comparison: softmax regression on the same 64 inputs.
    lin = LogisticRegression(C=1.0, max_iter=5000)
    lin.fit(A, ytr)

    r = lambda M: np.round(np.asarray(M, dtype=float), DECIMALS)
    layers = [
        {"W": r(mlp.coefs_[0].T), "b": r(mlp.intercepts_[0])},  # 32 x 64: row j is hidden neuron j
        {"W": r(mlp.coefs_[1].T), "b": r(mlp.intercepts_[1])},  # 10 x 32: row k is digit k
    ]
    hid, P = forward(layers, B)
    pred = P.argmax(axis=1)
    agree = int((pred == mlp.predict(B)).sum())
    right = int((pred == yte).sum())
    lin_right = int((lin.predict(B) == yte).sum())
    train_right = int((forward(layers, A)[1].argmax(axis=1) == ytr).sum())
    print(f"held-out: {right}/{len(yte)} = {right / len(yte):.4f} (rounded weights; agrees with sklearn on {agree})")
    print(f"straight-line reader: {lin_right}/{len(yte)} = {lin_right / len(yte):.4f}")
    print(f"training digits: {train_right}/{len(ytr)}")

    conf = np.zeros((10, 10), dtype=int)
    for t, p in zip(yte, pred):
        conf[t, p] += 1
    mistakes = sorted(
        [{"drawn": int(t), "read": int(p), "n": int(conf[t, p])} for t in range(10) for p in range(10) if t != p and conf[t, p]],
        key=lambda m: -m["n"],
    )
    top = P.max(axis=1)
    sure = top >= 0.9
    facts = {
        "version": "0.1 · 23DEC2026",
        "model": {"inputs": 64, "hidden": HIDDEN, "outputs": 10, "activation": "relu", "alpha": alpha,
                  "parameters": int(64 * HIDDEN + HIDDEN + HIDDEN * 10 + 10), "decimals": DECIMALS, "seed": SEED},
        "train": {"digits": int(len(ytr)), "writers": 30, "right": train_right},
        "test": {"digits": int(len(yte)), "writers": 13, "right": right,
                 "perDigit": [{"digit": k, "n": int((yte == k).sum()), "right": int(conf[k, k])} for k in range(10)]},
        "straightLine": {"right": lin_right, "digits": int(len(yte))},
        "writerCheck": same,
        "confusion": conf.tolist(),
        "mistakes": mistakes,
        # How often it was right when its top share was 90% or more, on the new writers' digits.
        "sure": {"threshold": 0.9, "n": int(sure.sum()), "right": int((pred[sure] == yte[sure]).sum())},
        "source": {"dataset": "UCI Optical Recognition of Handwritten Digits", "doi": "10.24432/C50P49",
                   "license": "CC BY 4.0", "sklearnIsTestFile": True},
    }

    # Example bitmaps from the 13 new writers: for each digit, two it reads right (the most
    # typical-looking, by share) and every digit we show as a mistake comes with its real answer.
    hexrow = lambda row: "%08x" % int("".join(map(str, row)), 2)
    def pack(i):
        return {"i": int(i), "digit": int(yte[i]), "read": int(pred[i]), "share": round(float(top[i]), 4),
                "rows": [hexrow(row) for row in bm[i]], "counts": Xte[i].tolist()}
    rng = np.random.default_rng(SEED)
    examples = []
    for k in range(10):
        ok = np.where((yte == k) & (pred == k))[0]
        # two at random from the confident-and-right ones, so they're ordinary, not cherry-picked best
        pool = ok[P[ok, k] >= 0.9]
        for i in rng.choice(pool, size=2, replace=False):
            examples.append(pack(i))
    wrong = np.where(pred != yte)[0]
    misreads = [pack(i) for i in rng.choice(wrong, size=min(8, len(wrong)), replace=False)]

    OUT.mkdir(parents=True, exist_ok=True)
    FIXTURES.mkdir(parents=True, exist_ok=True)
    tolist = lambda L: {"W": L["W"].tolist(), "b": L["b"].tolist()}
    weights = {"about": "Toy 1.9's digit reader: 64 -> 32 (ReLU) -> 10 (softmax). Trained by tools/train-digits.py "
                        "on UCI optdigits.tra (3,823 digits, 30 writers). Inputs are 8x8 ink counts 0..16 divided by 16.",
               "version": facts["version"], "layers": [tolist(L) for L in layers]}
    (OUT / "reader-weights.json").write_text(json.dumps(weights, separators=(",", ":")) + "\n")
    (OUT / "reader-facts.json").write_text(json.dumps(facts, indent=1) + "\n")
    (OUT / "examples.json").write_text(json.dumps({"about": "Real 32x32 bitmaps from UCI optdigits-orig.windep "
        "(the 13 writers the reader never saw). rows: 32 hex strings, one bit per pixel, 1 = ink. counts: the "
        "matching row of optdigits.tes.", "examples": examples, "misreads": misreads}, separators=(",", ":")) + "\n")

    # The fixture: 400 held-out digits (every mistake, the rest at random) with Python's shares.
    pick = list(wrong) + list(rng.choice(np.where(pred == yte)[0], size=400 - len(wrong), replace=False))
    fixture = {"about": "Held-out digits with the numpy forward pass's answers from the rounded weights. "
                        "tests/digits.test.js checks reader.js gives the same.",
               "cases": [{"i": int(i), "counts": Xte[i].tolist(), "label": int(yte[i]), "read": int(pred[i]),
                          "shares": [round(float(v), 7) for v in P[i]]} for i in sorted(pick)]}
    (FIXTURES / "digits-heldout.json").write_text(json.dumps(fixture, separators=(",", ":")) + "\n")
    print(f"wrote {OUT / 'reader-weights.json'}, reader-facts.json, examples.json, and the test fixture")


if __name__ == "__main__":
    sys.exit(main())
