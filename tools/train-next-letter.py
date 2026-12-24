# trcl-toys · tools/train-next-letter.py · trains the little model for Toy 8.2, "Guess the Next Letter".
# v0.1 · 24DEC2026 · Flame Johnson
#
# Practical: run from the repo root.
#   python tools/train-next-letter.py           development: trains and prints validation numbers only; writes nothing
#   python tools/train-next-letter.py --final   the one real run: trains, opens the sealed stories once, writes the files
# It
#   1. reads site/src/toys/next-letter/stories.txt (70 original cat stories, 28 symbols: a-z, space, full stop) and
#      splits them by seeded dice into three piles: 6 sealed test stories, 5 validation stories, 59 to learn from;
#   2. trains a character-level recurrent network in plain numpy, the same shape as Karpathy's min-char-rnn:
#        before any letter: memory h = 0
#        guess:  shares = softmax(Why . h + by)          (28 shares for the next symbol)
#        read:   h = tanh(Wxh[:, letter] + Whh . h + bh) (one-hot letter in, the memory carried on)
#      on random 48-letter windows of the learning stories (each window starts from a blank memory, as the toy
#      does), cross-entropy, backpropagation through time over the window, Adam, gradient clipping at norm 5. While
#      practicing, 1 letter in 10 that it reads is smudged (swapped for a random symbol; what it must guess stays
#      clean), so it can't lean on any one letter: a cousin of dropout (Toy 5.5) and of the smudges in Toy 5.8;
#   3. chooses the memory size (32, 48 or 64 numbers) and when to stop (early stopping, Toy 5.7) on the validation
#      stories only;
#   4. rounds the weights to 3 decimals (what the browser runs) and measures everything from the rounded weights:
#      bits per letter and right-first-guess rates on each pile, the same at word starts and inside words, and
#      counting baselines (a counter that looks at the last k letters, add-alpha smoothed, alpha and k chosen on
#      validation), so the network is compared with something simpler, not with nothing;
#   5. with --final only: the sealed stories' numbers, then writes the weights, the facts the page states, and a
#      fixture of numpy's shares on held-out text for tests/next-letter.test.js.
#
# For the record (development, 24 Dec 2026): the first runs used 34 stories; a 32-number network overfit within 500 steps
# and a counter looking at the last 2 letters did better on validation, so the corpus was doubled to 70 stories and
# the learning rate, smudging and step budget were set on validation numbers alone. The sealed stories were never
# opened before the single --final run that wrote the files.
#
# Philosophical: the stories it is tested on were written in the same voice as the ones it learned from, so the test
# is kind to it. It still finds out that guessing a story you have read is easier than guessing one you haven't,
# which is the whole difference between remembering and learning.

from __future__ import annotations

import json
import math
import re
import sys
import time
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
STORIES = ROOT / "site" / "src" / "toys" / "next-letter" / "stories.txt"
OUT = ROOT / "site" / "src" / "toys" / "next-letter"
FIXTURES = ROOT / "site" / "tests" / "fixtures"

ALPHABET = "abcdefghijklmnopqrstuvwxyz ."
V = len(ALPHABET)
IX = {c: i for i, c in enumerate(ALPHABET)}
SEED = 24122026
N_TEST, N_VAL = 6, 5
HIDDEN_CHOICES = [32, 48, 64]
WINDOW, BATCH = 48, 32
LR, CLIP = 2e-3, 5.0
SMUDGE = 0.1        # while practicing, each letter it reads is swapped for a random symbol 1 time in 10
MAX_STEPS, EVAL_EVERY, PATIENCE = 40000, 250, 12  # stop after 12 checks (3,000 steps) with no new best
DECIMALS = 3
LN2 = math.log(2)


def read_stories() -> list[dict]:
    stories, cur = [], None
    for line in STORIES.read_text(encoding="utf-8").splitlines():
        if line.startswith("## "):
            cur = {"title": line[3:].strip(), "lines": []}
            stories.append(cur)
        elif line.startswith("#") or not line.strip():
            continue
        else:
            cur["lines"].append(line.strip())
    for s in stories:
        s["text"] = " ".join(s.pop("lines"))
        bad = sorted(set(s["text"]) - set(ALPHABET))
        if bad:
            raise SystemExit(f"WIRING FAILURE: story '{s['title']}' has symbols outside the alphabet: {bad}")
    return stories


def enc(text: str) -> np.ndarray:
    return np.array([IX[c] for c in text], dtype=np.int64)


# ---------- the network: the same forward pass as site/src/widgets/tape/charrnn.js ----------
def init(H: int, rng) -> dict:
    return {
        "Wxh": rng.normal(0, 0.3, (H, V)),
        "Whh": rng.normal(0, 1 / math.sqrt(H), (H, H)) * 0.8,
        "Why": rng.normal(0, 0.1, (V, H)),
        "bh": np.zeros(H),
        "by": np.zeros(V),
    }


def softmax_rows(Y):
    Y = Y - Y.max(axis=1, keepdims=True)
    E = np.exp(Y)
    return E / E.sum(axis=1, keepdims=True)


def loss_and_grads(P: dict, W: np.ndarray, X: np.ndarray | None = None):
    """W: a batch of windows (B x L). Step t guesses W[:, t] from the memory after reading X[:, :t] (blank at t = 0).
    X is what it reads: W itself, or W with some letters smudged (the targets stay clean)."""
    X = W if X is None else X
    B, L = W.shape
    H = P["bh"].shape[0]
    hs = [np.zeros((B, H))]                     # hs[k + 1] = memory after reading letter k; hs[0] = blank
    for k in range(L - 1):
        hs.append(np.tanh(P["Wxh"].T[X[:, k]] + hs[-1] @ P["Whh"].T + P["bh"]))
    G = {k: np.zeros_like(v) for k, v in P.items()}
    loss = 0.0
    dY = []
    for t in range(L):
        p = softmax_rows(hs[t] @ P["Why"].T + P["by"])
        loss -= np.log(p[np.arange(B), W[:, t]]).sum()
        p[np.arange(B), W[:, t]] -= 1
        dY.append(p / (B * L))
    for t in range(L):
        G["Why"] += dY[t].T @ hs[t]
        G["by"] += dY[t].sum(0)
    dnext = np.zeros((B, H))
    for k in range(L - 2, -1, -1):              # memory after letter k feeds guess k + 1 and memory k + 1
        dh = dY[k + 1] @ P["Why"] + dnext
        dz = dh * (1 - hs[k + 1] ** 2)
        np.add.at(G["Wxh"].T, X[:, k], dz)
        G["Whh"] += dz.T @ hs[k]
        G["bh"] += dz.sum(0)
        dnext = dz @ P["Whh"]
    return loss / (B * L), G


def read_text(P: dict, x: np.ndarray):
    """Shares for every symbol of a text (the first from a blank memory) and the memory after each letter."""
    H = P["bh"].shape[0]
    h = np.zeros(H)
    shares, mem = [], []
    for c in x:
        y = P["Why"] @ h + P["by"]
        e = np.exp(y - y.max())
        shares.append(e / e.sum())
        h = np.tanh(P["Wxh"][:, c] + P["Whh"] @ h + P["bh"])
        mem.append(h)
    return np.array(shares), np.array(mem)


def word_start_mask(text: str) -> np.ndarray:
    """True where a letter starts a word: the first symbol, or a letter right after a space."""
    return np.array([i == 0 or (text[i - 1] == " " and text[i] not in " .") for i in range(len(text))])


def measure(P: dict, stories: list[dict]) -> dict:
    """Bits per letter and right-first-guess counts over whole stories, each read from a blank memory."""
    bits, right, n = 0.0, 0, 0
    ws_right = ws_n = in_right = in_n = 0
    for s in stories:
        x = enc(s["text"])
        sh, _ = read_text(P, x)
        got = sh[np.arange(len(x)), x]
        bits += float(-np.log2(got).sum())
        guess = sh.argmax(1)
        ok = guess == x
        right += int(ok.sum()); n += len(x)
        ws = word_start_mask(s["text"])
        inside = np.array([i > 0 and s["text"][i - 1] not in " ." and c not in " ." for i, c in enumerate(s["text"])])
        ws_right += int(ok[ws].sum()); ws_n += int(ws.sum())
        in_right += int(ok[inside].sum()); in_n += int(inside.sum())
    return {"letters": n, "bits": round(bits / n, 4), "right": right,
            "wordStarts": {"letters": ws_n, "right": ws_right}, "insideWords": {"letters": in_n, "right": in_right}}


def train(H: int, learn: str, val: list[dict], rng, label: str) -> tuple[dict, dict]:
    x = enc(learn)
    P = init(H, rng)
    M = {k: np.zeros_like(v) for k, v in P.items()}
    S = {k: np.zeros_like(v) for k, v in P.items()}
    best, best_P, best_step, since, curve = 1e9, None, 0, 0, []
    t0 = time.time()
    for step in range(1, MAX_STEPS + 1):
        starts = rng.integers(0, len(x) - WINDOW, BATCH)
        W = np.stack([x[s:s + WINDOW] for s in starts])
        X = W.copy()
        smudged = rng.random(W.shape) < SMUDGE
        X[smudged] = rng.integers(0, V, int(smudged.sum()))
        loss, G = loss_and_grads(P, W, X)
        norm = math.sqrt(sum(float((g ** 2).sum()) for g in G.values()))
        if norm > CLIP:
            for k in G:
                G[k] *= CLIP / norm
        for k in P:
            M[k] = 0.9 * M[k] + 0.1 * G[k]
            S[k] = 0.999 * S[k] + 0.001 * G[k] ** 2
            P[k] -= LR * (M[k] / (1 - 0.9 ** step)) / (np.sqrt(S[k] / (1 - 0.999 ** step)) + 1e-8)
        if step % EVAL_EVERY == 0:
            vb = measure(P, val)["bits"]
            curve.append({"step": step, "practice": round(loss / LN2, 4), "validation": vb})
            if vb < best - 1e-4:
                best, best_P, best_step, since = vb, {k: v.copy() for k, v in P.items()}, step, 0
            else:
                since += 1
            if since >= PATIENCE:
                break
    print(f"  {label}: hidden {H}, best validation {best:.3f} bits at step {best_step} (stopped at {step}, {time.time() - t0:.0f}s)")
    return best_P, {"hidden": H, "bestValidationBits": round(best, 4), "bestStep": best_step, "stoppedAt": step, "curve": curve}


# ---------- counting baselines: Shannon's approximations, done by computer ----------
def counter(learn_stories: list[dict], k: int, alpha: float):
    """A next-letter counter that looks at the last k symbols (a story's start padded with '^'), add-alpha smoothed."""
    from collections import Counter, defaultdict
    table = defaultdict(Counter)
    for s in learn_stories:
        t = "^" * k + s["text"]
        for i in range(k, len(t)):
            table[t[i - k:i]][t[i]] += 1

    def shares(ctx: str) -> np.ndarray:
        c = table.get(ctx)
        counts = np.array([c[ch] if c else 0 for ch in ALPHABET], dtype=float)
        return (counts + alpha) / (counts.sum() + alpha * V)
    return shares


def measure_counter(shares, k: int, stories: list[dict]) -> dict:
    bits, right, n = 0.0, 0, 0
    for s in stories:
        t = "^" * k + s["text"]
        for i in range(k, len(t)):
            p = shares(t[i - k:i])
            bits -= math.log2(p[IX[t[i]]])
            right += int(int(np.argmax(p)) == IX[t[i]])
            n += 1
    return {"letters": n, "bits": round(bits / n, 4), "right": right}


def main() -> None:
    final = "--final" in sys.argv
    stories = read_stories()
    rng = np.random.default_rng(SEED)
    order = rng.permutation(len(stories))
    test = [stories[i] for i in sorted(order[:N_TEST])]
    val = [stories[i] for i in sorted(order[N_TEST:N_TEST + N_VAL])]
    learn = [stories[i] for i in sorted(order[N_TEST + N_VAL:])]
    learn_text = " ".join(s["text"] for s in learn)
    print(f"{len(stories)} stories, {sum(len(s['text']) for s in stories):,} symbols · learn {len(learn)} "
          f"({len(learn_text):,} symbols) · validation {len(val)} · sealed {len(test)}")
    print("  validation:", ", ".join(s["title"] for s in val))

    tried = []
    for H in HIDDEN_CHOICES:
        P, info = train(H, learn_text, val, np.random.default_rng(SEED + H), "choosing")
        tried.append((H, info, P))
    best = min(info["bestValidationBits"] for _, info, _ in tried)
    # the smallest memory within 2% of the best: a smaller file for a phone, and fewer cells to look at
    H, info, P = next((h, i, p) for h, i, p in tried if i["bestValidationBits"] <= best * 1.02)
    print(f"chosen hidden {H}")
    R = {k: np.round(v, DECIMALS) for k, v in P.items()}

    m_learn, m_val = measure(R, learn), measure(R, val)
    print(f"rounded weights: learn {m_learn['bits']:.3f} bits, {m_learn['right']}/{m_learn['letters']} right · "
          f"validation {m_val['bits']:.3f} bits, {m_val['right']}/{m_val['letters']} right")

    # the counters: k and alpha chosen on validation
    cands = []
    for k in range(0, 6):
        for a in [0.003, 0.01, 0.03, 0.1, 0.3, 1.0]:
            cands.append((measure_counter(counter(learn, k, a), k, val)["bits"], k, a))
    by_k = {}
    for b, k, a in cands:
        if k not in by_k or b < by_k[k][0]:
            by_k[k] = (b, a)
    for k, (b, a) in sorted(by_k.items()):
        print(f"  counter, last {k} letters (alpha {a}): validation {b:.3f} bits")
    best_k = min(by_k, key=lambda k: by_k[k][0])
    print(f"best counter on validation: last {best_k} letters")

    if not final:
        print("development run: the sealed stories stay sealed, nothing written. Run with --final for the real thing.")
        return

    # ---------- the one real run: open the sealed stories ----------
    m_test = measure(R, test)
    print(f"SEALED test: {m_test['bits']:.3f} bits, {m_test['right']}/{m_test['letters']} right "
          f"(word starts {m_test['wordStarts']}, inside words {m_test['insideWords']})")
    counters = {}
    for k, (b, a) in sorted(by_k.items()):
        sh = counter(learn, k, a)
        counters[str(k)] = {"alpha": a, "validation": measure_counter(sh, k, val), "test": measure_counter(sh, k, test),
                            "learn": measure_counter(sh, k, learn)}
        print(f"  counter last {k}: test {counters[str(k)]['test']['bits']:.3f} bits, {counters[str(k)]['test']['right']} right")

    params = int(sum(v.size for v in R.values()))
    facts = {
        "version": "0.1 · 24DEC2026",
        "alphabet": ALPHABET,
        "model": {"hidden": H, "symbols": V, "parameters": params, "decimals": DECIMALS, "seed": SEED,
                  "window": WINDOW, "batch": BATCH, "learningRate": LR, "clip": CLIP, "smudge": SMUDGE, "optimizer": "Adam",
                  "evalEvery": EVAL_EVERY, "patience": PATIENCE, "bestStep": info["bestStep"], "stoppedAt": info["stoppedAt"],
                  "hiddenTried": [{"hidden": h, "validationBits": i["bestValidationBits"], "bestStep": i["bestStep"]} for h, i, _ in tried]},
        "split": {"learn": [s["title"] for s in learn], "validation": [s["title"] for s in val], "test": [s["title"] for s in test]},
        "symbols": {"all": sum(len(s["text"]) for s in stories), "learn": sum(len(s["text"]) for s in learn),
                    "validation": sum(len(s["text"]) for s in val), "test": sum(len(s["text"]) for s in test)},
        "measured": {"learn": m_learn, "validation": m_val, "test": m_test},
        "counters": counters,
        "bestCounter": best_k,
        "uniformBits": round(math.log2(V), 4),
        "curve": info["curve"],
    }
    OUT.mkdir(parents=True, exist_ok=True)
    tolist = lambda A: A.tolist()
    (OUT / "model-weights.json").write_text(json.dumps({
        "about": f"Toy 8.2's little model: a character-level recurrent network, {V} symbols in, {H} memory numbers, {V} shares out. "
                 f"Trained by tools/train-next-letter.py on {len(learn)} of the {len(stories)} stories in stories.txt.",
        "version": facts["version"], "alphabet": ALPHABET, **{k: tolist(v) for k, v in R.items()}}, separators=(",", ":")) + "\n")
    (OUT / "model-facts.json").write_text(json.dumps(facts, indent=1) + "\n")

    # the fixture: numpy's shares on two sealed stories' first 120 symbols, and the memory at a few steps
    FIXTURES.mkdir(parents=True, exist_ok=True)
    cases = []
    for s in test[:2]:
        t = s["text"][:120]
        sh, mem = read_text(R, enc(t))
        cases.append({"title": s["title"], "text": t, "shares": [[round(float(v), 6) for v in row] for row in sh],
                      "memory": {str(i): [round(float(v), 6) for v in mem[i]] for i in (0, 9, 59, 119)}})
    (FIXTURES / "next-letter-heldout.json").write_text(json.dumps({
        "about": "numpy's shares (and memory at four steps) from the rounded weights, on the first 120 symbols of two sealed stories.",
        "cases": cases}, separators=(",", ":")) + "\n")
    print("wrote model-weights.json, model-facts.json and tests/fixtures/next-letter-heldout.json")


if __name__ == "__main__":
    sys.exit(main())
